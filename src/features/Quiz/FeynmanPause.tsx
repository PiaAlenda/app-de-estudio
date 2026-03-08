interface Props {
    concept: string;
    onContinue: () => void;
}

export const FeynmanPause = ({ concept, onContinue }: Props) => {
    return (
        <div className="flex-1 bg-slate-50 flex items-center justify-center p-6 animate-in fade-in duration-700">
            <div className="max-w-2xl w-full glass-panel rounded-[2.5rem] p-10 text-center">
                <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-500 mx-auto mb-8 animate-float">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                </div>

                <h2 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-4">Técnica de Feynman</h2>
                <h1 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">
                    Momento de Maestro: <br /><span className="text-amber-600">{concept}</span>
                </h1>

                <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                    ¿Cómo le explicarías este concepto a un niño de 10 años?
                    Intentá resumirlo en voz alta o mentalmente antes de continuar.
                </p>

                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 mb-10">
                    <p className="text-slate-400 italic text-sm">
                        "Si no puedes explicarlo de forma sencilla, no lo entiendes lo suficiente." <br />
                        — Albert Einstein
                    </p>
                </div>

                <button
                    onClick={onContinue}
                    className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                    <span>Ya lo tengo claro</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    );
};
