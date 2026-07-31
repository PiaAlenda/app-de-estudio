import { useState } from 'react';

interface Props {
    onStart: (name: string) => void;
}

export const WelcomeScreen = ({ onStart }: Props) => {
    const [name, setName] = useState('');

    const handleStart = () => {
        if (name.trim()) {
            onStart(name.trim());
        }
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#F4F3EF] relative overflow-hidden">
            <div className="w-full max-w-sm flex flex-col items-center animate-fade-up min-h-0">
                <div className="mb-8 text-center shrink-0">
                    <div className="w-20 h-20 bg-[#E2E8E4] rounded-[24px] flex items-center justify-center shadow-[0px_10px_30px_rgba(0,0,0,0.03)] mx-auto mb-5 animate-float accelerated">
                        <img
                            src="/images/logo.png"
                            alt="NeuroQuest Logo"
                            className="w-11 h-11 object-contain"
                        />
                    </div>
                    <h1 className="text-4xl font-extrabold text-[#2C3E45] tracking-tight mb-1 leading-none font-heading">NeuroQuest</h1>
                    <p className="text-[#8B9DA8] font-medium text-xs tracking-wider">Active Recall · Neurociencia</p>
                </div>

                <div className="w-full bg-[#E2E8E4] rounded-[24px] p-8 shadow-[0px_10px_30px_rgba(0,0,0,0.03)]">
                    <div className="mb-6">
                        <label htmlFor="name" className="block text-[11px] font-bold text-[#8B9DA8] uppercase tracking-wider mb-3 ml-1">
                            ¿Cómo es tu nombre?
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                            placeholder="Ej: Pepe"
                            className="w-full bg-[#F4F3EF] border-2 border-transparent focus:border-[#C86D51]/40 focus:bg-white p-4 rounded-2xl text-[#2C3E45] font-bold placeholder:text-[#BCC8D0] outline-hidden transition-all text-sm accelerated"
                        />
                    </div>

                    <button
                        onClick={handleStart}
                        className="cursor-pointer w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group accelerated"
                    >
                        <span className="text-sm">Empezar a estudiar</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </button>

                    <p className="mt-5 text-center text-[#BCC8D0] text-[10px] font-medium leading-relaxed">
                        Sistema basado en <span className="text-[#4A7C59] font-bold">Active Recall</span> y <span className="text-[#4A7C59] font-bold">Neurociencia</span>.
                    </p>
                </div>

                <div className="mt-8 flex gap-6 shrink-0">
                    <div className="flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mb-1 text-[#8B9DA8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 2-2 3-4 5-2-2-4-3-4-5a4 4 0 0 1 4-4z"/><path d="M12 12v4"/><path d="M6 22c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>
                        <span className="text-[9px] font-bold text-[#8B9DA8] uppercase tracking-wider">Memoria</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mb-1 text-[#8B9DA8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                        <span className="text-[9px] font-bold text-[#8B9DA8] uppercase tracking-wider">Rapidez</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mb-1 text-[#8B9DA8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                        <span className="text-[9px] font-bold text-[#8B9DA8] uppercase tracking-wider">Logros</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
