import type { Topic } from '../../types';
import { topics } from '../../data/anatomy_data';

interface Props {
    onSelect: (topic: Topic) => void;
    wonCrowns: string[];
}

export const CrownSelectionPopup = ({ onSelect, wonCrowns }: Props) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />

            <div className="max-w-md w-full glass-panel rounded-[3rem] p-10 text-center relative z-10 animate-in zoom-in slide-in-from-bottom-10 duration-500">
                <div className="w-24 h-24 bg-amber-400 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-amber-200 animate-float">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /><path d="M12 17H12" /></svg>
                </div>

                <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em] mb-4">¡Desafío por la Corona!</h2>
                <h1 className="text-3xl font-black text-slate-900 mb-4 leading-tight">
                    Elegí tu módulo
                </h1>
                <p className="text-slate-500 mb-10 font-medium">
                    Seleccioná el tema por el cual querés ganar la corona. Si perdés, tu progreso se reinicia.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-10">
                    {topics.map((topic) => {
                        const hasCrown = wonCrowns.includes(topic.id);
                        return (
                            <button
                                key={topic.id}
                                disabled={hasCrown}
                                onClick={() => onSelect(topic)}
                                className={`p-6 rounded-3xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-300
                  ${hasCrown
                                        ? 'border-amber-200 bg-amber-50 opacity-40 grayscale -z-10 cursor-not-allowed'
                                        : 'border-slate-100 bg-slate-50 hover:border-sky-500 hover:bg-sky-50 active:scale-95'}
                `}
                            >
                                <span className="text-2xl">
                                    {topic.id === 'laringe' ? '🎙️' : topic.id === 'oido' ? '👂' : topic.id === 'pares-craneales' ? '🧠' : '🔬'}
                                </span>
                                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-tight">
                                    {topic.title.split(' ').pop()}
                                </span>
                                {hasCrown && (
                                    <div className="absolute top-2 right-2 text-amber-500 scale-75">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /></svg>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>

                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    ¿Estás listo para el recall extremo?
                </p>
            </div>
        </div>
    );
};
