import { useState } from 'react';
import { topics } from '../data/anatomy_data';
import type { Topic } from '../types';

interface Props {
    onSpinEnd: (topic: Topic) => void;
    userName: string;
    wonCrowns: string[];
    questProgress: number;
}

const ALL_TOPICS = topics;
const COLORS = ['bg-sky-500', 'bg-indigo-500', 'bg-blue-600', 'bg-violet-500'];
const ICONS = ['🗣️', '👂', '🧠', '🔬'];

export const TopicSelect = ({ onSpinEnd, userName, wonCrowns, questProgress }: Props) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);

    const spin = () => {
        if (isSpinning) return;

        setIsSpinning(true);
        const extraSpins = 5 + Math.floor(Math.random() * 5);
        const randomTopicIndex = Math.floor(Math.random() * ALL_TOPICS.length);
        const totalRotation = rotation + (extraSpins * 360) + (randomTopicIndex * 90);

        setRotation(totalRotation);

        setTimeout(() => {
            setIsSpinning(false);
            onSpinEnd(ALL_TOPICS[randomTopicIndex]);
        }, 4000);
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 selection:bg-sky-100 selection:text-sky-900 overflow-hidden">
            <div className="w-full max-w-sm flex flex-col items-center min-h-0">

                {/* User Greeting - Compact */}
                <div className="text-center mb-4 sm:mb-8 shrink-0">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">¡Hola, {userName}! 🧠</h2>
                    <p className="text-slate-500 text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em]">Elegí tu próximo desafío</p>
                </div>

                {/* Crowns Row - Compact */}
                <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8 shrink-0">
                    {ALL_TOPICS.map((topic, index) => {
                        const hasCrown = wonCrowns.includes(topic.id);
                        return (
                            <div
                                key={topic.id}
                                className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 transition-all duration-500 
                                    ${hasCrown ? 'bg-amber-400 border-amber-300 text-white shadow-lg rotate-12' : 'bg-white border-slate-100 text-slate-200'}
                                `}
                            >
                                <span className="text-xl sm:text-2xl">{hasCrown ? '👑' : ICONS[index]}</span>
                            </div>
                        );
                    })}
                </div>

                {/* The Roulette - Dynamic Size */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 mb-6 sm:mb-8 shrink-0 flex items-center justify-center">
                    {/* Indicator Arrow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
                        <div className="w-6 h-8 sm:w-8 sm:h-10 bg-slate-900 rounded-b-full shadow-xl flex items-end justify-center pb-1">
                            <div className="w-1 h-3 sm:w-1.5 sm:h-4 bg-white rounded-full animate-pulse" />
                        </div>
                    </div>

                    {/* Wheel Container */}
                    <div
                        className="w-full h-full rounded-full border-8 border-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.1)] relative overflow-hidden transition-transform duration-[4000ms] cubic-bezier(0.15, 0, 0.15, 1) accelerated"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                        }}
                    >
                        {ALL_TOPICS.map((topic, index) => (
                            <div
                                key={topic.id}
                                className="absolute top-0 left-0 w-full h-full"
                                style={{
                                    transform: `rotate(${index * 90}deg)`,
                                }}
                            >
                                <div
                                    className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 flex flex-col items-center pt-8 sm:pt-12 text-center
                                        ${COLORS[index % COLORS.length]}
                                    `}
                                    style={{
                                        clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
                                        transformOrigin: '50% 100%',
                                    }}
                                >
                                    <span className="text-[20px] sm:text-[28px] mb-1 sm:mb-2">{ICONS[index % ICONS.length]}</span>
                                    <p className="text-[8px] sm:text-[10px] font-black text-white/90 uppercase tracking-widest leading-none px-4">
                                        {topic.title.split(' ')[0]}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {/* Center Cap */}
                        <div className="absolute inset-0 m-auto w-12 h-12 sm:w-16 sm:h-16 bg-slate-900 rounded-full z-10 border-4 border-white shadow-2xl flex items-center justify-center">
                            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-ping" />
                        </div>
                    </div>
                </div>

                {/* Progress Indicators - Compact */}
                <div className="w-full space-y-4 shrink-0 px-4">
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-3 sm:h-4 bg-slate-100 rounded-full border border-slate-100 overflow-hidden p-0.5 shadow-inner">
                            <div
                                className="h-full bg-linear-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-1000 accelerated"
                                style={{ width: `${(questProgress / 4) * 100}%` }}
                            />
                        </div>
                        <span className="text-[10px] sm:text-xs font-black text-sky-600 whitespace-nowrap">{questProgress}/4 PARA CORONA</span>
                    </div>

                    <button
                        onClick={spin}
                        disabled={isSpinning}
                        className="cursor-pointer w-full py-4 sm:py-5 bg-slate-900 text-white font-bold rounded-2xl shadow-xl hover:bg-slate-800 disabled:opacity-50 transition-all flex items-center justify-center gap-3 group active:scale-95 accelerated"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={isSpinning ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}><path d="M21 12a9 9 0 1 1-6.219-8.56" /><path d="M22 10V3h-7" /></svg>
                        <span className="text-sm sm:text-base uppercase tracking-widest">{isSpinning ? 'Girando...' : '¡GIRAR!'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
