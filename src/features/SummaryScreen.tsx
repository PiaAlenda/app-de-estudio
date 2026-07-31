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
    let Message = "Sigue practicando para dominar la psicología.";
    let IconColor = "text-[#8B9DA8] bg-[#E2E8E4]";

    if (percentage === 100) {
        Title = "¡Excelente, " + session.name + "!";
        Message = "Has demostrado un dominio total de este módulo. ¡Sos un experto!";
        IconColor = "text-[#4A7C59] bg-[#4A7C59]/10";
    } else if (percentage >= 70) {
        Title = "¡Muy bien, " + session.name + "!";
        Message = "Tenés una base sólida. ¡Un par de repasos más y llegás al 100%!";
        IconColor = "text-[#C86D51] bg-[#C86D51]/10";
    }

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-[#F4F3EF] relative overflow-hidden">
            <div className="flex-1 flex flex-col max-w-md mx-auto w-full p-6 text-center animate-fade-up min-h-0 overflow-y-auto no-scrollbar pb-6 accelerated">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-[24px] mb-5 animate-float shrink-0 mx-auto ${IconColor}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                        <path d="M4 22h16" />
                        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                </div>

                <h1 className="text-2xl font-bold text-[#2C3E45] mb-2 tracking-tight leading-tight shrink-0 text-balance font-heading">{Title}</h1>
                <p className="text-[#8B9DA8] mb-8 text-sm font-medium leading-relaxed shrink-0">{Message}</p>

                {/* Crown Progress */}
                <div className="mb-6 flex flex-col items-center shrink-0">
                    <div className="flex gap-3 mb-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-700 accelerated ${i < session.crowns.length ? 'bg-[#C86D51] text-white shadow-[0px_10px_30px_rgba(200,109,81,0.15)]' : 'bg-[#EAE5DF] text-[#8B9DA8]'}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /><path d="M12 17H12" /></svg>
                            </div>
                        ))}
                    </div>

                    <div className="w-full max-w-[180px] flex items-center gap-2">
                        <div className="flex-1 h-2 bg-[#EAE5DF] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#C86D51] transition-all duration-1000 accelerated"
                                style={{ width: `${(session.points / 3) * 100}%` }}
                            />
                        </div>
                        <span className="text-[9px] font-bold text-[#C86D51] whitespace-nowrap">{session.points}/3 Pts</span>
                    </div>
                </div>

                {session.crowns.length >= 4 && (
                    <div className="mb-6 p-5 bg-[#4A7C59]/10 rounded-[24px] border border-[#4A7C59]/20 animate-fade-up shrink-0">
                        <h3 className="text-[#4A7C59] font-bold text-sm mb-1 leading-none font-heading">¡Cerebro Maestro!</h3>
                        <p className="text-[#8B9DA8] text-xs font-medium italic leading-none">Tus sinapsis están a nivel experto.</p>
                    </div>
                )}

                {/* Neurons & Streak */}
                <div className="bg-[#E2E8E4] rounded-[24px] p-6 shadow-[0px_10px_30px_rgba(0,0,0,0.03)] mb-6 shrink-0">
                    <div className="flex flex-col items-center">
                        <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-4xl font-extrabold text-[#2C3E45] tracking-tighter leading-none">{session.neurons}</span>
                            <span className="text-[#8B9DA8] font-bold text-xs uppercase tracking-wider leading-none">Neuronas</span>
                        </div>
                        <p className="text-[9px] font-bold text-[#BCC8D0] uppercase tracking-wider mb-4">Activadas en esta sesión</p>

                        {session.streak >= 2 && (
                            <div className="px-3 py-1.5 bg-[#C86D51]/10 rounded-2xl border border-[#C86D51]/20 flex items-center gap-2 animate-fade-up">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
                                <span className="text-[10px] font-bold text-[#C86D51] uppercase">Racha de {session.streak}</span>
                            </div>
                        )}
                    </div>

                    <div className="mt-5 w-full bg-[#F4F3EF] h-3 rounded-full overflow-hidden shadow-inner">
                        <div
                            className="h-full transition-all duration-[2000ms] ease-out bg-gradient-to-r from-[#C86D51] via-[#E2E8E4] to-[#4A7C59] accelerated"
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                    </div>
                    <div className="mt-2 flex justify-between items-center px-1">
                        <span className="text-[8px] font-bold text-[#BCC8D0] uppercase tracking-wider">Nivel de Sinapsis</span>
                        <span className="text-[10px] font-bold text-[#2C3E45]">{percentage}%</span>
                    </div>
                </div>

                {/* Action Button */}
                <button
                    onClick={onRestart}
                    className="cursor-pointer w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group shrink-0 accelerated mt-auto"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    <span className="text-sm">Continuar</span>
                </button>
            </div>
        </div>
    );
};
