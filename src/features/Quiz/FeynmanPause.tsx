interface Props {
    concept: string;
    onContinue: () => void;
}

export const FeynmanPause = ({ concept, onContinue }: Props) => {
    return (
        <div className="flex-1 bg-[#F4F3EF] flex items-center justify-center p-6 animate-fade-up">
            <div className="max-w-2xl w-full bg-[#E2E8E4] rounded-[24px] p-8 sm:p-10 text-center shadow-[0px_10px_30px_rgba(0,0,0,0.03)]">
                <div className="w-16 h-16 bg-[#C86D51]/10 rounded-[24px] flex items-center justify-center text-[#C86D51] mx-auto mb-6 animate-float">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                </div>

                <h2 className="text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-3">Técnica de Feynman</h2>
                <h1 className="text-2xl font-bold text-[#2C3E45] mb-5 leading-tight font-heading">
                    Momento de Maestro: <br /><span className="text-[#C86D51]">{concept}</span>
                </h1>

                <p className="text-base text-[#8B9DA8] mb-8 leading-relaxed font-medium">
                    ¿Cómo le explicarías este concepto a un niño de 10 años?
                    Intentá resumirlo en voz alta o mentalmente antes de continuar.
                </p>

                <div className="bg-[#F4F3EF] border-2 border-dashed border-[#E2E8E4] rounded-[24px] p-6 mb-8">
                    <p className="text-[#BCC8D0] italic text-sm">
                        "Si no puedes explicarlo de forma sencilla, no lo entiendes lo suficiente." <br />
                        — Albert Einstein
                    </p>
                </div>

                <button
                    onClick={onContinue}
                    className="w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                    <span>Ya lo tengo claro</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    );
};
