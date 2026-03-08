import type { UserSession, Topic } from '../types';

interface Props {
    session: UserSession;
    topic: Topic;
    onRestart: () => void;
}

export const SummaryScreen = ({ session, topic, onRestart }: Props) => {
    const maxScore = topic.questions.length;
    const percentage = Math.round((session.score / maxScore) * 100);

    let Title = "¡Buen trabajo!";
    let Message = "Sigue practicando para dominar la anatomía.";
    let IconColor = "text-sky-500 bg-sky-50";

    if (percentage === 100) {
        Title = "¡Excelente, " + session.name + "!";
        Message = "Has demostrado un dominio total de este módulo. ¡Sos un experto!";
        IconColor = "text-emerald-500 bg-emerald-50";
    } else if (percentage >= 70) {
        Title = "¡Muy bien, " + session.name + "!";
        Message = "Tenés una base sólida. ¡Un par de repasos más y llegás al 100%!";
        IconColor = "text-emerald-400 bg-emerald-50";
    }

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-slate-50 relative overflow-hidden selection:bg-sky-100 selection:text-sky-900">
            {/* Decorative background */}
            <div className="absolute inset-0 medical-gradient-bg opacity-5 -z-10" />

            <div className="flex-1 flex flex-col max-w-md mx-auto w-full p-4 sm:p-10 text-center animate-in fade-in zoom-in duration-700 min-h-0 overflow-y-auto no-scrollbar pb-6 accelerated">
                <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl mb-4 sm:mb-8 animate-float shrink-0 ${IconColor}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-12 sm:h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                        <path d="M4 22h16" />
                        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 mb-2 tracking-tight leading-tight shrink-0 text-balance">{Title}</h1>
                <p className="text-slate-500 mb-6 sm:mb-10 text-sm sm:text-lg font-medium leading-relaxed shrink-0">{Message}</p>

                {/* Crown & Points Progress - Compact Row */}
                <div className="mb-6 sm:mb-8 flex flex-col items-center shrink-0">
                    <div className="flex gap-2 sm:gap-3 mb-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-700 accelerated ${i < session.crowns.length ? 'bg-amber-400 text-white scale-110 rotate-12 shadow-xl' : 'bg-slate-100 text-slate-300'}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /><path d="M12 17H12" /></svg>
                            </div>
                        ))}
                    </div>

                    <div className="w-full max-w-[180px] sm:max-w-[200px] flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-amber-400 transition-all duration-1000 accelerated"
                                style={{ width: `${(session.points / 3) * 100}%` }}
                            />
                        </div>
                        <span className="text-[9px] font-black text-amber-500 whitespace-nowrap">{session.points}/3 Pts</span>
                    </div>
                </div>

                {session.crowns.length >= 4 && (
                    <div className="mb-6 sm:mb-10 p-4 sm:p-6 medical-gradient-bg rounded-2xl sm:rounded-[2.5rem] shadow-2xl shadow-sky-200 animate-bounce shrink-0 accelerated">
                        <h3 className="text-white font-black text-sm sm:text-xl mb-1 leading-none">¡Cerebro Maestro! 🧠</h3>
                        <p className="text-sky-100 text-[10px] sm:text-base font-medium tracking-wide italic leading-none">Tus sinapsis están a nivel experto.</p>
                    </div>
                )}

                {/* Neurons & Streak Display - Optimized for Mobile */}
                <div className="bg-white border-2 border-slate-100 rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 mb-6 sm:mb-10 shadow-xl shadow-slate-200/50 relative overflow-hidden group shrink-0">
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tighter leading-none">{session.neurons}</span>
                            <span className="text-sky-500 font-black text-xs sm:text-xl uppercase tracking-widest leading-none">Neuronas</span>
                        </div>
                        <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4 sm:mb-6">Activadas en esta sesión</p>

                        {session.streak >= 2 && (
                            <div className="px-3 py-1.5 bg-amber-50 rounded-xl sm:rounded-2xl border border-amber-100 flex items-center gap-2 animate-bounce accelerated">
                                <span className="text-base sm:text-lg">🔥</span>
                                <span className="text-[9px] sm:text-xs font-black text-amber-700 uppercase">Racha de {session.streak}</span>
                            </div>
                        )}
                    </div>

                    <div className="mt-6 sm:mt-8 w-full bg-slate-100 h-3 sm:h-4 rounded-full overflow-hidden border border-slate-50 relative">
                        <div
                            className={`h-full transition-all duration-[2000ms] ease-out bg-linear-to-r from-sky-400 via-blue-500 to-indigo-600 accelerated`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                    </div>
                    <div className="mt-2 sm:mt-3 flex justify-between items-center px-1">
                        <span className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nivel de Sinapsis</span>
                        <span className="text-[10px] sm:text-xs font-black text-sky-600">{percentage}%</span>
                    </div>
                </div>

                {/* Action Button - Sticky at bottom of scroll area */}
                <button
                    onClick={onRestart}
                    className=" cursor-pointer w-full py-4 sm:py-5 bg-slate-900 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group shrink-0 accelerated mt-auto"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-[-45deg] transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    <span className="text-sm sm:text-base">Continuar</span>
                </button>
            </div>
        </div>
    );
};
