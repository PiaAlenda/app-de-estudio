import { useState, useEffect } from 'react';
import type { Topic, Question } from '../../types';
import { popQuestions } from '../../data/pop_data';
import { psychMessages, chestRewards, type Reward } from '../../data/gamification_data';

interface Props {
    topic: Topic;
    onFinish: (score: number) => void;
}

export const QuizManager = ({ topic, onFinish }: Props) => {
    const [anatomyQuestion, setAnatomyQuestion] = useState<Question | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [showSecondChancePrompt, setShowSecondChancePrompt] = useState(false);
    const [isPopQuestion, setIsPopQuestion] = useState(false);
    const [hasUsedSecondChance, setHasUsedSecondChance] = useState(false);
    const [score, setScore] = useState(0);
    const [isPopWin, setIsPopWin] = useState(false);

    // Gamification state
    const [correctCount, setCorrectCount] = useState(0);
    const [showChest, setShowChest] = useState(false);
    const [reward, setReward] = useState<Reward | null>(null);
    const [showMiniChallenge, setShowMiniChallenge] = useState(false);
    const [miniChallengeActive, setMiniChallengeActive] = useState(false);
    const [timer, setTimer] = useState(5);

    // Select a random question from the topic on mount
    useEffect(() => {
        const randomIdx = Math.floor(Math.random() * topic.questions.length);
        const q = topic.questions[randomIdx];
        setAnatomyQuestion(q);
        setCurrentQuestion(q);
    }, [topic]);

    // Timer for mini-challenge
    useEffect(() => {
        let interval: any;
        if (miniChallengeActive && timer > 0) {
            interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        } else if (timer === 0 && miniChallengeActive) {
            setMiniChallengeActive(false);
            setScore(0);
            setShowFeedback(true);
        }
        return () => clearInterval(interval);
    }, [miniChallengeActive, timer]);

    const handleSelect = (id: string) => {
        if (showFeedback || showChest || showMiniChallenge) return;
        setSelectedId(id);
    };

    const handleConfirm = () => {
        if (!selectedId || !currentQuestion) return;

        const isCorrect = selectedId === currentQuestion.correctAnswerId;

        if (isCorrect) {
            const nextCorrectCount = correctCount + 1;
            setCorrectCount(nextCorrectCount);

            if (isPopQuestion) {
                setIsPopWin(true);
                setShowFeedback(true);
            } else {
                // Gamification triggers
                if (nextCorrectCount % 5 === 0) {
                    const randomReward = chestRewards[Math.floor(Math.random() * chestRewards.length)];
                    setReward(randomReward);
                    setShowChest(true);
                } else if (nextCorrectCount % 3 === 0 && !miniChallengeActive) {
                    setShowMiniChallenge(true);
                } else {
                    setScore(1);
                    setShowFeedback(true);
                }
            }
        } else {
            if (!isPopQuestion && !hasUsedSecondChance) {
                setShowSecondChancePrompt(true);
            } else {
                setScore(0);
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
        setIsPopQuestion(true);
        setSelectedId(null);
        const randomPop = popQuestions[Math.floor(Math.random() * popQuestions.length)];
        setCurrentQuestion(randomPop);
    };

    const handleRejectSecondChance = () => {
        setScore(0);
        setShowSecondChancePrompt(false);
        setShowFeedback(true);
    };

    const handleFinish = () => {
        if (isPopWin) {
            setIsPopWin(false);
            setIsPopQuestion(false);
            setCurrentQuestion(anatomyQuestion);
            setSelectedId(null);
            setShowFeedback(false);
        } else {
            onFinish(score);
        }
    };

    if (!currentQuestion) return null;

    const isCorrect = showFeedback && (score === 1 || isPopWin);

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-slate-50 selection:bg-sky-100 selection:text-sky-900 overflow-hidden">
            {/* Main content - Scrollable only if absolutely necessary, but intended to fit */}
            <main className="flex-1 flex flex-col max-w-2xl mx-auto w-full p-4 sm:p-6 md:p-8 min-h-0">

                {/* Mini Challenge Timer Overlay - Positioned relative to main for better flow */}
                {miniChallengeActive && (
                    <div className="fixed top-4 right-4 z-[100] animate-in slide-in-from-right duration-500 scale-75 sm:scale-100 origin-top-right">
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 flex flex-col items-center justify-center font-black shadow-2xl transition-all ${timer <= 2 ? 'bg-rose-500 border-rose-200 text-white animate-pulse' : 'bg-white border-sky-400 text-sky-600'}`}>
                            <span className="text-[8px] sm:text-[10px] uppercase opacity-60">Tiempo</span>
                            <span className="text-xl sm:text-2xl leading-none">{timer}s</span>
                        </div>
                    </div>
                )}

                {/* Question Info & Scrollable body */}
                <div className="flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar pb-6 accelerated">
                    {/* Header */}
                    <div className="mb-4 sm:mb-6 shrink-0">
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <span className={`px-3 py-1 text-[9px] sm:text-[10px] font-bold rounded-full uppercase tracking-widest border ${isPopQuestion ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-sky-50 text-sky-600 border-sky-100'}`}>
                                {isPopQuestion ? '🔥 Rescate Pop' : `Módulo: ${topic.title}`}
                            </span>
                            {miniChallengeActive && (
                                <span className="px-3 py-1 bg-amber-500 text-white text-[9px] sm:text-[10px] font-black rounded-full uppercase tracking-widest animate-pulse shadow-lg shadow-amber-200">
                                    ⚡ Mini Desafío
                                </span>
                            )}
                        </div>

                        {!isPopQuestion && currentQuestion.imageUrl && (
                            <div className="mb-4 sm:mb-6 rounded-2xl sm:rounded-[2rem] overflow-hidden border-2 sm:border-4 border-white shadow-xl animate-in zoom-in duration-500 max-h-32 sm:max-h-48 flex items-center justify-center bg-white shrink-0">
                                <img
                                    src={currentQuestion.imageUrl}
                                    alt="Visual de la pregunta"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        )}

                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 leading-tight tracking-tight text-balance">
                            {currentQuestion.text}
                        </h2>
                    </div>

                    {/* Alternatives */}
                    <div className="space-y-2 sm:space-y-4">
                        {currentQuestion.alternatives.map((alt) => {
                            const isSelected = selectedId === alt.id;
                            const isCorrectOption = alt.id === currentQuestion.correctAnswerId;

                            let btnClass = "border-slate-200 bg-white hover:border-sky-300 shadow-sm";
                            if (isSelected) btnClass = "border-sky-500 bg-sky-50 ring-2 ring-sky-500/20";

                            if (showFeedback) {
                                if (isCorrectOption) btnClass = "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20";
                                else if (isSelected && !isCorrectOption) btnClass = "border-rose-500 bg-rose-50 ring-2 ring-rose-500/20 opacity-80";
                                else btnClass = "border-slate-100 bg-slate-50 opacity-40 pointer-events-none";
                            }

                            return (
                                <button
                                    key={alt.id}
                                    onClick={() => handleSelect(alt.id)}
                                    disabled={showFeedback || showSecondChancePrompt || showChest || showMiniChallenge}
                                    className={`w-full text-left p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-2 transition-all duration-300 flex items-center group relative overflow-hidden active:scale-[0.98] ${btnClass}`}
                                >
                                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl border-2 flex items-center justify-center mr-3 sm:mr-4 shrink-0 transition-all duration-300
                                        ${isSelected ? 'bg-sky-500 border-sky-500 scale-110' : 'border-slate-200 group-hover:border-sky-300'}
                                        ${showFeedback && isCorrectOption ? 'bg-emerald-500 border-emerald-500 scale-110 shadow-lg shadow-emerald-100' : ''}
                                    `}>
                                        {(isSelected || (showFeedback && isCorrectOption)) ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        ) : (
                                            <span className="text-[10px] sm:text-xs font-bold text-slate-300 group-hover:text-sky-400">{alt.id.toUpperCase()}</span>
                                        )}
                                    </div>
                                    <span className="font-bold text-slate-700 text-sm sm:text-base md:text-lg leading-snug">{alt.text}</span>
                                </button>
                            );
                        })}
                    </div>

                    {showFeedback && (
                        <div className="mt-4 sm:mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500 shrink-0">
                            <div className={`p-4 sm:p-6 rounded-2xl sm:rounded-[2.5rem] border-2 
                                ${isPopWin ? 'bg-sky-50 border-sky-100' :
                                    isCorrect ? 'bg-emerald-50 border-emerald-100' :
                                        'bg-rose-50 border-rose-100'}`}>

                                <h4 className={`font-black uppercase tracking-wider text-[10px] mb-2 
                                    ${isPopWin ? 'text-sky-700' :
                                        isCorrect ? 'text-emerald-700' :
                                            'text-rose-700'}`}>

                                    {isPopWin ? '¡Rescate musical! 🎤' :
                                        isCorrect ? psychMessages.correct[Math.floor(Math.random() * psychMessages.correct.length)] :
                                            isPopQuestion ? '¡Casi lográs el rescate! 🎸' : psychMessages.incorrect[Math.floor(Math.random() * psychMessages.incorrect.length)]}
                                </h4>

                                <p className={`font-bold text-sm sm:text-base md:text-lg leading-relaxed 
                                    ${isPopWin ? 'text-sky-800' :
                                        isCorrect ? 'text-emerald-800' :
                                            'text-rose-800'}`}>

                                    {isPopWin ? '¡Increíble! Ahora volvé con todo a la de anatomía.' :
                                        isCorrect ? currentQuestion.funFact || ' 🧠 ¡Tu cerebro acaba de reforzar este concepto!' :
                                            isPopQuestion ? 'El pop es difícil, pero la anatomía es tu prioridad.' :
                                                psychMessages.near[Math.floor(Math.random() * psychMessages.near.length)]}
                                </p>

                                {!isPopWin && currentQuestion.explanation && (
                                    <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-100/50">
                                        <p className="text-slate-600 text-[11px] sm:text-sm font-medium leading-relaxed italic">{currentQuestion.explanation}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Button - Sticky at bottom */}
                <div className="pt-2 sm:pt-4 shrink-0 bg-slate-50/80 backdrop-blur-xs">
                    {!showFeedback && !showSecondChancePrompt && !showChest && !showMiniChallenge && (
                        <button
                            onClick={handleConfirm}
                            disabled={!selectedId}
                            className={`cursor-pointer w-full py-4 sm:py-5 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl disabled:opacity-20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 accelerated ${miniChallengeActive ? 'bg-amber-500 shadow-amber-200' : 'bg-slate-900'}`}
                        >
                            <span className="text-sm sm:text-base">Comprobar respuesta</span>
                        </button>
                    )}

                    {showFeedback && (
                        <button
                            onClick={handleFinish}
                            className="w-full py-4 sm:py-5 bg-linear-to-r from-sky-500 to-blue-600 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl transition-all active:scale-[0.98] accelerated"
                        >
                            <span className="text-sm sm:text-base">Continuar</span>
                        </button>
                    )}
                </div>
            </main>

            {/* Same Modals as before but with slightly better mobile sizing */}
            {showMiniChallenge && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-md" />
                    <div className="max-w-xs w-full glass-panel rounded-[2rem] p-6 text-center relative z-10 animate-in zoom-in duration-500 border-t-8 border-sky-400">
                        <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center text-sky-500 mx-auto mb-4 shadow-lg shadow-sky-100">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-1">¡MINI DESAFÍO! ⚡</h3>
                        <p className="text-slate-500 mb-6 text-sm font-medium italic">5 segundos para ganar neuronas extra.</p>
                        <button
                            onClick={startMiniChallenge}
                            className="w-full py-3 sm:py-4 bg-sky-500 text-white font-bold rounded-xl shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all active:scale-95 text-sm"
                        >
                            ¡ESTOY LISTO!
                        </button>
                    </div>
                </div>
            )}

            {showChest && reward && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-amber-900/60 backdrop-blur-md" />
                    <div className="max-w-xs w-full glass-panel rounded-[2rem] p-6 text-center relative z-10 animate-in zoom-in duration-500 border-t-8 border-amber-400">
                        <div className="w-20 h-20 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mx-auto mb-4 shadow-2xl shadow-amber-200 rotate-12">
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M21 15V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" /></svg>
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-0.5 uppercase">¡COFRE! 🎁</h3>
                        <p className="text-amber-600 font-black text-[10px] uppercase tracking-widest mb-4">{reward.title}</p>

                        <div className="bg-amber-50/50 p-4 rounded-2xl border-2 border-amber-100 mb-6 max-h-32 overflow-y-auto">
                            <p className="text-slate-700 font-bold text-xs sm:text-sm leading-relaxed">{reward.content}</p>
                        </div>

                        <button
                            onClick={() => { setShowChest(false); setScore(1); setShowFeedback(true); }}
                            className="w-full py-3 sm:py-4 bg-slate-900 text-white font-bold rounded-xl shadow-xl hover:bg-slate-800 transition-all text-sm"
                        >
                            ¡Genial! Continuar
                        </button>
                    </div>
                </div>
            )}

            {showSecondChancePrompt && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
                    <div className="max-w-xs w-full glass-panel rounded-[2rem] p-6 text-center relative z-10 animate-in zoom-in duration-500">
                        <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-1">¡Casii, no te desanimes!</h3>
                        <p className="text-slate-500 mb-6 text-sm font-medium italic">¿Queres otra oportunidad con preguntas pop?</p>
                        <div className="grid grid-cols-2 gap-3">
                            <button onClick={handleRejectSecondChance} className="py-3 bg-slate-100 text-slate-500 font-bold rounded-xl hover:bg-slate-200 transition-all text-xs cursor-pointer">No, soy muy pro</button>
                            <button onClick={handleAcceptSecondChance} className="py-3 bg-linear-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-rose-200 transition-all text-xs active:scale-95 cursor-pointer">¡Sí, porfa ayuda!</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
