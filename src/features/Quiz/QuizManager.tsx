import { useState, useEffect } from 'react';
import type { Topic, Question } from '../../types';
import { mixedQuestions } from '../../data/mixed_data';
import { psychMessages, chestRewards, type Reward } from '../../data/gamification_data';
import type { QuizProgress } from '../../lib/save';
import confetti from 'canvas-confetti';

let audioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playFailure() {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const freqs = [620, 530, 450, 380, 320];
    const noteLen = 0.1;
    const gap = 0.07;

    freqs.forEach((freq, i) => {
        const t = now + i * (noteLen + gap);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.08, t + 0.008);
        gain.gain.linearRampToValueAtTime(0.07, t + noteLen * 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, t + noteLen);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + noteLen + 0.01);
    });
}

function playCelebration() {
    const defaults = { spread: 60, ticks: 100, gravity: 0.8, decay: 0.94, startVelocity: 30 };
    confetti({ ...defaults, particleCount: 50, origin: { x: 0.2, y: 0.6 } });
    confetti({ ...defaults, particleCount: 50, origin: { x: 0.8, y: 0.6 } });
    setTimeout(() => {
        confetti({ ...defaults, particleCount: 30, origin: { x: 0.3, y: 0.5 }, spread: 45 });
        confetti({ ...defaults, particleCount: 30, origin: { x: 0.7, y: 0.5 }, spread: 45 });
    }, 200);

    const ctx = getAudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(950, now + 0.35);
    osc.frequency.linearRampToValueAtTime(750, now + 0.5);
    osc.frequency.exponentialRampToValueAtTime(500, now + 1);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.08);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(800, now);
    osc2.frequency.exponentialRampToValueAtTime(1900, now + 0.35);
    osc2.frequency.linearRampToValueAtTime(1500, now + 0.5);
    osc2.frequency.exponentialRampToValueAtTime(1000, now + 1);
    gain2.gain.setValueAtTime(0.06, now);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 1);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now);
    osc2.stop(now + 1);

    for (let i = 0; i < 40; i++) {
        const t = now + 0.5 + Math.random() * 1.8;
        const g = ctx.createGain();
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(1500 + Math.random() * 3500, t);
        g.gain.setValueAtTime(0.03 + Math.random() * 0.07, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.02 + Math.random() * 0.04);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.05);
    }
}

interface Props {
    topic: Topic;
    onFinish: (score: number) => void;
    initialQuizProgress?: QuizProgress | null;
    onProgressChange?: (progress: QuizProgress) => void;
}

export const QuizManager = ({ topic, onFinish, initialQuizProgress, onProgressChange }: Props) => {
    const saved = initialQuizProgress ?? null;
    const initQuestion = () => topic.questions[Math.floor(Math.random() * topic.questions.length)];
    const findQuestion = (id: string | null | undefined): Question | null => {
        if (!id) return null;
        return topic.questions.find(q => q.id === id) ?? mixedQuestions.find(q => q.id === id) ?? null;
    };

    const [psychologyQuestion] = useState<Question | null>(() => saved?.psychologyQuestionId ? findQuestion(saved.psychologyQuestionId) : initQuestion());
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(() => saved?.questionId ? findQuestion(saved.questionId) : initQuestion());
    const [selectedId, setSelectedId] = useState<string | null>(saved?.selectedId ?? null);
    const [showFeedback, setShowFeedback] = useState(saved?.showFeedback ?? false);
    const [showSecondChancePrompt, setShowSecondChancePrompt] = useState(saved?.showSecondChancePrompt ?? false);
    const [isMixedQuestion, setIsMixedQuestion] = useState(saved?.isMixedQuestion ?? false);
    const [hasUsedSecondChance, setHasUsedSecondChance] = useState(saved?.hasUsedSecondChance ?? false);
    const [score, setScore] = useState(saved?.score ?? 0);
    const [isMixedWin, setIsMixedWin] = useState(saved?.isMixedWin ?? false);

    const [correctCount, setCorrectCount] = useState(saved?.correctCount ?? 0);
    const [showChest, setShowChest] = useState(saved?.showChest ?? false);
    const [reward, setReward] = useState<Reward | null>(saved?.reward ?? null);
    const [showMiniChallenge, setShowMiniChallenge] = useState(saved?.showMiniChallenge ?? false);
    const [miniChallengeActive, setMiniChallengeActive] = useState(saved?.miniChallengeActive ?? false);
    const [timer, setTimer] = useState(saved?.timer ?? 5);

    // Stable feedback message state (avoid Math.random in render)
    const [feedbackTitle, setFeedbackTitle] = useState(saved?.feedbackTitle ?? '');
    const [feedbackMessage, setFeedbackMessage] = useState(saved?.feedbackMessage ?? '');

    useEffect(() => {
        if (!currentQuestion) return;
        onProgressChange?.({
            questionId: currentQuestion.id,
            psychologyQuestionId: psychologyQuestion?.id ?? null,
            selectedId,
            showFeedback,
            feedbackTitle,
            feedbackMessage,
            showSecondChancePrompt,
            isMixedQuestion,
            hasUsedSecondChance,
            score,
            isMixedWin,
            correctCount,
            showChest,
            reward,
            showMiniChallenge,
            miniChallengeActive,
            timer,
        });
    }, [currentQuestion, psychologyQuestion, selectedId, showFeedback, feedbackTitle, feedbackMessage, showSecondChancePrompt, isMixedQuestion, hasUsedSecondChance, score, isMixedWin, correctCount, showChest, reward, showMiniChallenge, miniChallengeActive, timer, onProgressChange]);

    useEffect(() => {
        if (!miniChallengeActive || timer <= 0) return;
        const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        return () => clearInterval(interval);
    }, [miniChallengeActive, timer]);

    useEffect(() => {
        if (!miniChallengeActive || timer > 0) return;
        playFailure();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMiniChallengeActive(false);
        setScore(0);
        setShowFeedback(true);
    }, [timer, miniChallengeActive]);

    const handleSelect = (id: string) => {
        if (showFeedback || showChest || showMiniChallenge) return;
        setSelectedId(id);
    };

    const pickMessage = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    const handleConfirm = () => {
        if (!selectedId || !currentQuestion) return;

        const isCorrect = selectedId === currentQuestion.correctAnswerId;

        if (isCorrect) {
            playCelebration();
            const nextCorrectCount = correctCount + 1;
            setCorrectCount(nextCorrectCount);

            if (isMixedQuestion) {
                setIsMixedWin(true);
                setFeedbackTitle('¡Rescate!');
                setFeedbackMessage('¡Increíble! Ahora volvé con todo a la de psicología.');
                setShowFeedback(true);
            } else {
                if (nextCorrectCount % 5 === 0) {
                    const randomReward = chestRewards[Math.floor(Math.random() * chestRewards.length)];
                    setReward(randomReward);
                    setShowChest(true);
                } else if (nextCorrectCount % 3 === 0 && !miniChallengeActive) {
                    setShowMiniChallenge(true);
                } else {
                    setScore(1);
                    setFeedbackTitle(pickMessage(psychMessages.correct));
                    setFeedbackMessage(currentQuestion.funFact || ' Tu cerebro acaba de reforzar este concepto.');
                    setShowFeedback(true);
                }
            }
        } else {
            if (!isMixedQuestion && !hasUsedSecondChance) {
                playFailure();
                setShowSecondChancePrompt(true);
            } else {
                playFailure();
                setScore(0);
                if (isMixedQuestion) {
                    setFeedbackTitle('¡Casi lográs el rescate!');
                    setFeedbackMessage('La cultura general es difícil, pero la psicología es tu prioridad.');
                } else {
                    setFeedbackTitle(pickMessage(psychMessages.incorrect));
                    setFeedbackMessage(pickMessage(psychMessages.near));
                }
                setShowFeedback(true);
            }
        }
    };

    const startMiniChallenge = () => {
        setShowMiniChallenge(false);
        setMiniChallengeActive(true);
        setTimer(5);
    };

    const handleAcceptSecondChance = () => {
        setHasUsedSecondChance(true);
        setShowSecondChancePrompt(false);
        setIsMixedQuestion(true);
        setSelectedId(null);
        const randomMixed = mixedQuestions[Math.floor(Math.random() * mixedQuestions.length)];
        setCurrentQuestion(randomMixed);
    };

    const handleRejectSecondChance = () => {
        playFailure();
        setScore(0);
        setShowSecondChancePrompt(false);
        setShowFeedback(true);
    };

    const handleFinish = () => {
        if (isMixedWin) {
            setIsMixedWin(false);
            setIsMixedQuestion(false);
            setCurrentQuestion(psychologyQuestion);
            setSelectedId(null);
            setShowFeedback(false);
        } else {
            onFinish(score);
        }
    };

    if (!currentQuestion) return null;

    const isCorrect = showFeedback && (score === 1 || isMixedWin);

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-[#F4F3EF] overflow-hidden">
            <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full p-4 sm:p-6 md:p-8 min-h-0 overflow-hidden">

                {/* Timer - Breathing halo */}
                {miniChallengeActive && (
                    <div className="fixed top-4 right-4 z-[100] animate-fade-up">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-full bg-[#C86D51]/10 blur-xl animate-breathe" />
                            <div className={`w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center font-bold shadow-[0px_10px_30px_rgba(0,0,0,0.03)] relative bg-white ${timer <= 2 ? 'border-[#C86D51] text-[#C86D51]' : 'border-[#E2E8E4] text-[#2C3E45]'}`}>
                                <span className="text-[8px] uppercase opacity-50 tracking-wider">Tiempo</span>
                                <span className="text-xl leading-none">{timer}s</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar">
                    <div className="my-auto flex flex-col w-full pb-6 accelerated">
                    {/* Header */}
                    <div className="mb-5 shrink-0">
                        <div className="flex items-center justify-between mb-4">
                            <span className={`px-3 py-1.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${isMixedQuestion ? 'bg-[#EAE5DF] text-[#C86D51]' : 'bg-[#E2E8E4] text-[#2C3E45]'}`}>
                                {isMixedQuestion ? 'Rescate Mixto' : topic.title}
                            </span>

                            {/* Progress dots */}
                            {!isMixedQuestion && (
                                <div className="flex gap-1.5">
                                    {[0, 1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className={`w-2 h-2 rounded-full transition-all duration-300 ${i <= (correctCount % 4) ? 'bg-[#4A7C59]' : 'bg-[#EAE5DF]'}`}
                                        />
                                    ))}
                                </div>
                            )}

                            {miniChallengeActive && (
                                <span className="px-3 py-1.5 bg-[#C86D51] text-white text-[9px] font-bold rounded-full uppercase tracking-wider animate-pulse shadow-[0px_10px_30px_rgba(200,109,81,0.15)]">
                                    Mini Desafío
                                </span>
                            )}
                        </div>

                        {!isMixedQuestion && currentQuestion.imageUrl && (
                            <div className="mb-4 rounded-[24px] overflow-hidden border-2 border-white shadow-[0px_10px_30px_rgba(0,0,0,0.03)] max-h-32 flex items-center justify-center bg-white shrink-0">
                                <img
                                    src={currentQuestion.imageUrl}
                                    alt="Visual de la pregunta"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        )}

                        <h2 className="text-xl sm:text-2xl font-bold text-[#2C3E45] leading-snug tracking-tight text-balance">
                            {currentQuestion.text}
                        </h2>
                    </div>

                    {/* Answer Cards - Zen style */}
                    <div className="space-y-3">
                        {currentQuestion.alternatives.map((alt) => {
                            const isSelected = selectedId === alt.id;
                            const isCorrectOption = alt.id === currentQuestion.correctAnswerId;

                            let cardStyle = "bg-[#EAE5DF] text-[#2C3E45] hover:bg-[#E2E8E4]";

                            if (isSelected && !showFeedback) {
                                cardStyle = "bg-[#E2E8E4] text-[#2C3E45] ring-2 ring-[#2C3E45]/10";
                            }

                            if (showFeedback) {
                                if (isCorrectOption) {
                                    cardStyle = "bg-[#4A7C59] text-white shadow-[0_0_24px_rgba(74,124,89,0.25)]";
                                } else if (isSelected && !isCorrectOption) {
                                    cardStyle = "bg-[#C86D51] text-white shadow-[0_0_24px_rgba(200,109,81,0.25)]";
                                } else {
                                    cardStyle = "bg-[#EAE5DF] text-[#BCC8D0] opacity-40";
                                }
                            }

                            return (
                                <button
                                    key={alt.id}
                                    onClick={() => handleSelect(alt.id)}
                                    disabled={showFeedback || showSecondChancePrompt || showChest || showMiniChallenge}
                                    className={`w-full text-left p-5 rounded-[24px] transition-all duration-300 flex items-center justify-between group active:scale-[0.98] shadow-[0px_10px_30px_rgba(0,0,0,0.02)] ${cardStyle}`}
                                >
                                    <span className={`font-medium text-sm sm:text-base leading-snug ${showFeedback && isCorrectOption ? 'text-white' : ''}`}>{alt.text}</span>

                                    <span className={`w-3 h-3 rounded-full transition-all duration-300 shrink-0 ml-4
                                        ${showFeedback && isCorrectOption ? 'bg-white' :
                                          showFeedback && isSelected && !isCorrectOption ? 'bg-white/60' :
                                          isSelected ? 'bg-[#2C3E45]/30' : 'bg-[#2C3E45]/10 group-hover:bg-[#2C3E45]/20'}`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                    {/* Feedback */}
                    {showFeedback && (
                        <div className="mt-5 animate-fade-up shrink-0">
                            <div className={`p-5 rounded-[24px] border
                                ${isCorrect || isMixedWin ? 'bg-[#4A7C59]/5 border-[#4A7C59]/20' : 'bg-[#C86D51]/10 border-[#C86D51]/30'}`}>

                                <h4 className={`font-bold uppercase tracking-wider text-[10px] mb-2
                                    ${isCorrect || isMixedWin ? 'text-[#4A7C59]' : 'text-[#C86D51]'}`}>
                                    {feedbackTitle}
                                </h4>

                                <p className="font-medium text-sm leading-relaxed text-[#2C3E45]">
                                    {feedbackMessage}
                                </p>

                                {!isCorrect && !isMixedWin && (
                                    <p className="text-[#C86D51] text-xs font-bold italic mt-2 leading-relaxed">
                                        {pickMessage(psychMessages.encourage)}
                                    </p>
                                )}

                                {!isMixedWin && currentQuestion.explanation && (
                                    <div className="mt-3 pt-3 border-t border-white/50">
                                        <p className="text-[#2C3E45] text-xs font-semibold leading-relaxed">{currentQuestion.explanation}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-3 shrink-0">
                    {!showFeedback && !showSecondChancePrompt && !showChest && !showMiniChallenge && (
                        <button
                            onClick={handleConfirm}
                            disabled={!selectedId}
                            className={`cursor-pointer w-full py-4 text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] disabled:opacity-20 hover:scale-[1.01] active:scale-[0.98] transition-all accelerated ${miniChallengeActive ? 'bg-[#C86D51]' : 'bg-[#2C3E45]'}`}
                        >
                            <span className="text-sm">Comprobar respuesta</span>
                        </button>
                    )}

                    {showFeedback && (
                        <button
                            onClick={handleFinish}
                            className="w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] transition-all active:scale-[0.98] hover:bg-[#3a5260] accelerated"
                        >
                            <span className="text-sm">Continuar</span>
                        </button>
                    )}
                </div>
            </main>

            {/* Sad Emoji Rain */}
            {showFeedback && !isCorrect && !isMixedWin && (
                <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
                    {[
                        { emoji: '😢', left: 12, top: 25 },
                        { emoji: '😭', left: 78, top: 35 },
                        { emoji: '😔', left: 30, top: 20 },
                        { emoji: '💔', left: 65, top: 45 },
                        { emoji: '😞', left: 50, top: 30 },
                        { emoji: '😿', left: 20, top: 55 },
                        { emoji: '🥀', left: 85, top: 60 },
                        { emoji: '💧', left: 42, top: 65 },
                    ].map((item, i) => (
                        <span
                            key={i}
                            className="absolute animate-sad-float"
                            style={{
                                left: `${item.left}%`,
                                top: `${item.top}%`,
                                animationDelay: `${0.2 + i * 0.12}s`,
                                animationDuration: `${2.2 + (i % 3) * 0.6}s`,
                                fontSize: `${1.2 + (i % 4) * 0.3}rem`,
                            }}
                        >
                            {item.emoji}
                        </span>
                    ))}
                </div>
            )}

            {/* Mini Challenge Modal */}
            {showMiniChallenge && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-fade-up">
                    <div className="fixed inset-0 bg-[#2C3E45]/40 backdrop-blur-sm" />
                    <div className="max-w-xs w-full bg-[#E2E8E4] rounded-[24px] p-6 text-center relative z-10 animate-scale-in shadow-[0px_20px_60px_rgba(0,0,0,0.06)]">
                        <div className="w-14 h-14 bg-[#C86D51]/10 rounded-2xl flex items-center justify-center text-[#C86D51] mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>
                        </div>
                        <h3 className="text-lg font-bold text-[#2C3E45] mb-1 font-heading">Mini Desafío</h3>
                        <p className="text-[#8B9DA8] mb-6 text-sm font-medium italic">5 segundos para ganar neuronas extra.</p>
                        <button
                            onClick={startMiniChallenge}
                            className="w-full py-3.5 bg-[#C86D51] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(200,109,81,0.15)] hover:bg-[#b85d41] transition-all active:scale-95 text-sm"
                        >
                            ¡ESTOY LISTO!
                        </button>
                    </div>
                </div>
            )}

            {/* Chest Modal */}
            {showChest && reward && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 animate-fade-up">
                    <div className="fixed inset-0 bg-[#2C3E45]/40 backdrop-blur-sm" />
                    <div className="max-w-xs w-full bg-[#E2E8E4] rounded-[24px] p-6 text-center relative z-10 animate-scale-in shadow-[0px_20px_60px_rgba(0,0,0,0.06)]">
                        <div className="w-16 h-16 bg-[#C86D51]/10 rounded-2xl flex items-center justify-center text-[#C86D51] mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M21 15V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" /></svg>
                        </div>
                        <h3 className="text-base font-bold text-[#2C3E45] mb-0.5 uppercase tracking-wider font-heading">Cofre</h3>
                        <p className="text-[#C86D51] font-bold text-[10px] uppercase tracking-wider mb-4">{reward.title}</p>

                        <div className="bg-[#F4F3EF] p-4 rounded-2xl mb-5">
                            <p className="text-[#2C3E45] font-medium text-xs sm:text-sm leading-relaxed">{reward.content}</p>
                        </div>

                        <button
                            onClick={() => { setShowChest(false); setScore(1); setShowFeedback(true); }}
                            className="w-full py-3.5 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] transition-all text-sm"
                        >
                            Continuar
                        </button>
                    </div>
                </div>
            )}

            {/* Second Chance Modal */}
            {showSecondChancePrompt && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-fade-up">
                    <div className="fixed inset-0 bg-[#2C3E45]/40 backdrop-blur-sm" />
                    <div className="max-w-xs w-full bg-[#E2E8E4] rounded-[24px] p-6 text-center relative z-10 animate-scale-in shadow-[0px_20px_60px_rgba(0,0,0,0.06)]">
                        <div className="w-12 h-12 bg-[#C86D51]/10 rounded-xl flex items-center justify-center text-[#C86D51] mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                        </div>
                        <h3 className="text-base font-bold text-[#2C3E45] mb-1 font-heading">¡Casi, no te desanimes!</h3>
                        <p className="text-[#8B9DA8] mb-6 text-sm font-medium italic">¿Querés otra oportunidad con preguntas pop?</p>
                        <div className="grid grid-cols-2 gap-3">
                            <button onClick={handleRejectSecondChance} className="py-3 bg-[#EAE5DF] text-[#8B9DA8] font-bold rounded-2xl hover:bg-[#E2E8E4] transition-all text-xs cursor-pointer">No, sigamos</button>
                            <button onClick={handleAcceptSecondChance} className="py-3 bg-[#C86D51] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(200,109,81,0.15)] hover:bg-[#b85d41] transition-all text-xs active:scale-95 cursor-pointer">¡Sí, dale!</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
