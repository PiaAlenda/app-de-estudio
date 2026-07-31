import { useEffect, useState } from 'react';
import type { AppState, UserSession, Topic } from './types';
import { WelcomeScreen } from './features/WelcomeScreen';
import { TopicSelect } from './features/TopicSelect';
import { QuizManager } from './features/Quiz/QuizManager';
import { SummaryScreen } from './features/SummaryScreen';
import { CrownSelectionPopup } from './features/Quiz/CrownSelectionPopup';
import { topics } from './data/anatomy_data';
import { loadSave, writeSave, clearSave, type QuizProgress } from './lib/save';

const defaultSession: UserSession = {
    name: '',
    selectedTopicId: null,
    score: 0,
    points: 0,
    neurons: 0,
    streak: 0,
    crowns: [],
    currentQuestionIndex: 0,
    answers: {},
};

function App() {
    const [appState, setAppState] = useState<AppState>(() => loadSave()?.appState ?? 'WELCOME');
    const [showCrownPopup, setShowCrownPopup] = useState(false);
    const [isCrownQuest, setIsCrownQuest] = useState(() => loadSave()?.isCrownQuest ?? false);
    const [session, setSession] = useState<UserSession>(() => loadSave()?.session ?? defaultSession);
    const [quizProgress, setQuizProgress] = useState<QuizProgress | null>(() => loadSave()?.quiz ?? null);

    useEffect(() => {
        writeSave({ version: 1, appState, session, isCrownQuest, quiz: quizProgress });
    }, [appState, session, isCrownQuest, quizProgress]);

    const handleStart = (name: string) => {
        setSession(prev => ({ ...prev, name }));
        setAppState('TOPIC_SELECTION');
    };

    const handleExit = () => {
        clearSave();
        setSession(defaultSession);
        setQuizProgress(null);
        setIsCrownQuest(false);
        setShowCrownPopup(false);
        setAppState('WELCOME');
    };

    const handleSpinEnd = (topic: Topic) => {
        setSession(prev => ({
            ...prev,
            selectedTopicId: topic.id,
            currentQuestionIndex: 0,
            answers: {}
        }));
        setIsCrownQuest(false);
        setQuizProgress(null);
        setAppState('QUIZ');
    };

    const handleQuizFinish = (pointsGained: number) => {
        setSession(prev => {
            let newPoints = prev.points;
            const newCrowns = [...prev.crowns];
            let newNeurons = prev.neurons;
            const newStreak = pointsGained > 0 ? prev.streak + 1 : 0;

            // Neurons calculation: +3 per correct answer
            // + bonus for streak
            if (pointsGained > 0) {
                newNeurons += 3;
                if (newStreak >= 3) newNeurons += 10; // Streak bonus
            }

            if (isCrownQuest) {
                if (pointsGained > 0 && prev.selectedTopicId && !newCrowns.includes(prev.selectedTopicId)) {
                    newCrowns.push(prev.selectedTopicId);
                }
                newPoints = 0; // Reset progress after challenge
            } else {
                newPoints = prev.points + pointsGained;
            }

            return {
                ...prev,
                points: newPoints,
                neurons: newNeurons,
                streak: newStreak,
                crowns: newCrowns,
                score: prev.score + pointsGained
            };
        });

        setQuizProgress(null);
        setAppState('SUMMARY');
    };

    const handleRestart = () => {
        // Check for crown challenge trigger
        if (session.points >= 4) {
            setShowCrownPopup(true);
            return;
        }

        setSession(prev => ({
            ...prev,
            selectedTopicId: null,
            currentQuestionIndex: 0,
            answers: {},
        }));
        setQuizProgress(null);
        setAppState('TOPIC_SELECTION');
    };

    const startCrownQuest = (topic: Topic) => {
        setShowCrownPopup(false);
        setIsCrownQuest(true);
        setSession(prev => ({
            ...prev,
            selectedTopicId: topic.id,
            currentQuestionIndex: 0,
            answers: {}
        }));
        setQuizProgress(null);
        setAppState('QUIZ');
    };

    const currentTopic = topics.find(t => t.id === session.selectedTopicId);

    return (
        <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#F4F3EF]">
            {/* Breathing halo background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full bg-[#C86D51]/5 blur-[120px] animate-breathe" />
                <div className="absolute -bottom-1/3 -right-1/4 w-3/4 h-3/4 rounded-full bg-[#4A7C59]/5 blur-[100px] animate-breathe" style={{ animationDelay: '-2s' }} />
            </div>

            <div className="flex-1 relative flex flex-col overflow-hidden">
                {appState === 'WELCOME' && (
                    <WelcomeScreen onStart={handleStart} />
                )}

                {appState === 'TOPIC_SELECTION' && (
                    <TopicSelect
                        onSpinEnd={handleSpinEnd}
                        onExit={handleExit}
                        userName={session.name}
                        wonCrowns={session.crowns}
                        questProgress={session.points}
                    />
                )}

                {appState === 'QUIZ' && currentTopic && (
                    <QuizManager
                        topic={currentTopic}
                        onFinish={handleQuizFinish}
                        initialQuizProgress={quizProgress}
                        onProgressChange={setQuizProgress}
                    />
                )}

                {appState === 'SUMMARY' && currentTopic && (
                    <SummaryScreen
                        session={session}
                        topic={currentTopic}
                        onRestart={handleRestart}
                    />
                )}
            </div>

            {showCrownPopup && (
                <CrownSelectionPopup
                    wonCrowns={session.crowns}
                    onSelect={startCrownQuest}
                />
            )}

            {/* Footer Branding - Compact */}
            {appState !== 'WELCOME' && (
                <footer className="py-3 px-4 text-center text-[#3B5866] text-[11px] font-bold tracking-widest bg-[#E2E8E4]/80 backdrop-blur-sm border-t border-[#D5DDD8] shrink-0">
                    <p>NEUROQUEST · DALE MI AMOR VOS PODES</p>
                </footer>
            )}
        </div>
    );
}

export default App;
