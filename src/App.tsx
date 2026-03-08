import { useState } from 'react';
import type { AppState, UserSession, Topic } from './types';
import { WelcomeScreen } from './features/WelcomeScreen';
import { TopicSelect } from './features/TopicSelect';
import { QuizManager } from './features/Quiz/QuizManager';
import { SummaryScreen } from './features/SummaryScreen';
import { CrownSelectionPopup } from './features/Quiz/CrownSelectionPopup';
import { topics } from './data/anatomy_data';

function App() {
  const [appState, setAppState] = useState<AppState>('WELCOME');
  const [showCrownPopup, setShowCrownPopup] = useState(false);
  const [isCrownQuest, setIsCrownQuest] = useState(false);
  const [session, setSession] = useState<UserSession>({
    name: '',
    selectedTopicId: null,
    score: 0,
    points: 0,
    neurons: 0,
    streak: 0,
    crowns: [],
    currentQuestionIndex: 0,
    answers: {},
  });

  const handleStart = (name: string) => {
    setSession(prev => ({ ...prev, name }));
    setAppState('TOPIC_SELECTION');
  };

  const handleSpinEnd = (topic: Topic) => {
    setSession(prev => ({
      ...prev,
      selectedTopicId: topic.id,
      currentQuestionIndex: 0,
      answers: {}
    }));
    setIsCrownQuest(false);
    setAppState('QUIZ');
  };

  const handleQuizFinish = (pointsGained: number) => {
    setSession(prev => {
      let newPoints = prev.points;
      let newCrowns = [...prev.crowns];
      let newNeurons = prev.neurons;
      let newStreak = pointsGained > 0 ? prev.streak + 1 : 0;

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
    setAppState('QUIZ');
  };

  const currentTopic = topics.find(t => t.id === session.selectedTopicId);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 selection:bg-sky-100 selection:text-sky-900">
      <div className="flex-1 relative flex flex-col overflow-hidden">
        {appState === 'WELCOME' && (
          <WelcomeScreen onStart={handleStart} />
        )}

        {appState === 'TOPIC_SELECTION' && (
          <TopicSelect
            onSpinEnd={handleSpinEnd}
            userName={session.name}
            wonCrowns={session.crowns}
            questProgress={session.points}
          />
        )}

        {appState === 'QUIZ' && currentTopic && (
          <QuizManager topic={currentTopic} onFinish={handleQuizFinish} />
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

      {/* Footer Branding - Compact on mobile */}
      {appState !== 'WELCOME' && (
        <footer className="py-3 px-4 text-center text-slate-400 text-[10px] font-bold tracking-widest bg-white/50 backdrop-blur-sm border-t border-slate-100 shrink-0">
          <p>⭑⭑⭑⭑© DALE B VOS PODES ⭑⭑⭑⭑</p>
        </footer>
      )}
    </div>
  );
}

export default App;
