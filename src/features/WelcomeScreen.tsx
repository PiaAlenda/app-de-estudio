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
        <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 relative overflow-hidden selection:bg-sky-100 selection:text-sky-900">
            {/* Background pattern */}
            <div className="absolute inset-0 medical-gradient-bg opacity-5 -z-10" />

            <div className="w-full max-w-sm flex flex-col items-center animate-in fade-in zoom-in duration-700 min-h-0">
                <div className="mb-6 sm:mb-10 text-center shrink-0">
                    <div className="w-16 h-16 sm:w-24 sm:h-24 medical-gradient-bg rounded-[1.5rem] sm:rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-sky-200 mx-auto mb-4 sm:mb-6 animate-float accelerated">
                        <img
                            src="/images/logo.png"
                            alt="NeuroQuest Logo"
                            className="w-10 h-10 sm:w-14 sm:h-14 object-contain"
                        />
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter mb-1 sm:mb-2 leading-none">NeuroQuest</h1>
                    <p className="text-sky-600 font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em]"></p>
                </div>

                <div className="w-full glass-panel rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 shadow-2xl shadow-slate-200/50 border border-white shrink-0">
                    <div className="mb-6 sm:mb-8">
                        <label htmlFor="name" className="block text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest mb-3 sm:mb-4 ml-1">
                            ¿Cómo es tu nombre?
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                            placeholder="Ej: Pepe"
                            className="w-full bg-slate-100 border-2 border-transparent focus:border-sky-500 focus:bg-white p-4 sm:p-5 rounded-xl sm:rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 outline-hidden transition-all text-sm sm:text-base accelerated"
                        />
                    </div>

                    <button
                        onClick={handleStart}
                        className="cursor-pointer w-full py-4 sm:py-5 bg-slate-900 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group accelerated"
                    >
                        <span className="text-sm sm:text-base">Empezar a estudiar</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </button>

                    <p className="mt-4 sm:mt-6 text-center text-slate-400 text-[9px] sm:text-[10px] font-medium leading-relaxed">
                        Sistema basado en <span className="text-sky-500 font-bold">Active Recall</span> y <span className="text-sky-500 font-bold">Neurociencia</span>.
                    </p>
                </div>

                <div className="mt-6 sm:mt-10 flex gap-4 sm:gap-6 shrink-0 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex flex-col items-center">
                        <span className="text-xl sm:text-2xl mb-1">🧠</span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Memoria</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-xl sm:text-2xl mb-1">⚡</span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Rapidez</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-xl sm:text-2xl mb-1">🏆</span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Logros</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
