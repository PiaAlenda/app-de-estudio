import { useState } from 'react';
import { topics } from '../data/anatomy_data';
import type { Topic } from '../types';

let audioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function scheduleTick(ctx: AudioContext, time: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200 + Math.random() * 600, time);
    osc.frequency.exponentialRampToValueAtTime(400, time + 0.03);
    gain.gain.setValueAtTime(0.25 + Math.random() * 0.1, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.04);
}

function scheduleLand(ctx: AudioContext, time: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, time);
    osc.frequency.exponentialRampToValueAtTime(200, time + 0.15);
    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.15);
}

function playRouletteSound() {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const duration = 3.9;

    const bufSize = Math.ceil(duration * ctx.sampleRate);
    const noiseBuffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2500, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + duration);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18, now);
    noiseGain.gain.linearRampToValueAtTime(0.06, now + duration * 0.4);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);

    let t = 0.15;
    let interval = 0.075;
    const decay = Math.exp(Math.log(0.55 / interval) / duration);
    while (t < duration) {
        scheduleTick(ctx, now + t);
        interval *= decay;
        t += interval;
    }

    scheduleLand(ctx, now + duration - 0.05);
}

interface Props {
    onSpinEnd: (topic: Topic) => void;
    onExit: () => void;
    userName: string;
    wonCrowns: string[];
    questProgress: number;
}

const ALL_TOPICS = topics;
const COLORS = ['bg-[#C86D51]', 'bg-[#4A7C59]', 'bg-[#2C3E45]', 'bg-[#8B9DA8]'];
const TOPIC_ICONS = [
    <svg key="brain" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 2-2 3-4 5-2-2-4-3-4-5a4 4 0 0 1 4-4z"/><path d="M12 12v4"/><path d="M6 22c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>,
    <svg key="child" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 22c0-4 3.6-8 8-8s8 4 8 8"/><path d="M20 8l-4 4"/><path d="M4 8l4 4"/></svg>,
    <svg key="leaf" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
    <svg key="lightbulb" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>,
    <svg key="heart" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    <svg key="book" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
];

export const TopicSelect = ({ onSpinEnd, onExit, userName, wonCrowns, questProgress }: Props) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

    const spin = () => {
        if (isSpinning) return;

        setIsSpinning(true);
        playRouletteSound();
        const extraSpins = 5 + Math.floor(Math.random() * 5);
        const randomTopicIndex = Math.floor(Math.random() * ALL_TOPICS.length);
        const totalRotation = rotation + (extraSpins * 360) + (((ALL_TOPICS.length - randomTopicIndex) % ALL_TOPICS.length) * 60);

        setRotation(totalRotation);

        setTimeout(() => {
            setIsSpinning(false);
            setSelectedTopic(ALL_TOPICS[randomTopicIndex]);
        }, 4000);
    };

    const topicIndex = selectedTopic ? ALL_TOPICS.indexOf(selectedTopic) : -1;

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#F4F3EF] overflow-hidden">
            {/* Exit Button */}
            <button
                onClick={onExit}
                className="absolute top-4 left-4 z-30 flex items-center gap-2 px-3.5 py-2 bg-[#EAE5DF] text-[#2C3E45] rounded-full font-bold text-xs uppercase tracking-wider shadow-[0px_10px_30px_rgba(0,0,0,0.04)] hover:bg-[#E2E8E4] transition-all active:scale-95 cursor-pointer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></svg>
                Salir
            </button>

            <div className="w-full max-w-sm flex flex-col items-center justify-center flex-1 min-h-0">

                {/* User Greeting */}
                <div className="text-center mb-4 shrink-0">
                    <h2 className="text-xl font-extrabold text-[#2C3E45] tracking-tight font-heading">¡Hola, {userName}!</h2>
                    <p className="text-[#8B9DA8] text-[11px] font-medium uppercase tracking-wider">Elegí tu próximo desafío</p>
                </div>

                {/* Crowns Row */}
                <div className="flex gap-3 mb-6 shrink-0">
                    {ALL_TOPICS.map((topic, index) => {
                        const hasCrown = wonCrowns.includes(topic.id);
                        return (
                            <div
                                key={topic.id}
                                className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 
                                    ${hasCrown ? 'bg-[#C86D51] border-[#C86D51]/30 text-white shadow-[0px_10px_30px_rgba(200,109,81,0.15)]' : 'bg-[#EAE5DF] border-[#E2E8E4] text-[#8B9DA8]'}
                                `}
                            >
                                {hasCrown ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M12 17H12"/></svg>
                                ) : (
                                    <span className="text-[#8B9DA8]">{TOPIC_ICONS[index]}</span>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* The Roulette */}
                <div className="relative w-64 h-64 mb-6 shrink-0 flex items-center justify-center">
                    {/* Indicator Arrow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
                        <div className="w-6 h-8 bg-[#2C3E45] rounded-b-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] flex items-end justify-center pb-1">
                            <div className="w-1 h-3 bg-white/80 rounded-full animate-pulse" />
                        </div>
                    </div>

                    {/* Wheel Container */}
                    <div
                        className="w-full h-full rounded-full border-[6px] border-[#2C3E45] shadow-[0px_10px_30px_rgba(0,0,0,0.03)] relative overflow-hidden transition-transform duration-[4000ms] cubic-bezier(0.15, 0, 0.15, 1) accelerated"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                        }}
                    >
                        {ALL_TOPICS.map((topic, index) => (
                            <div
                                key={topic.id}
                                className="absolute top-0 left-0 w-full h-full"
                                    style={{
                                        transform: `rotate(${index * 60}deg)`,
                                    }}
                                >
                                    <div
                                        className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 flex flex-col items-center pt-6 text-center ${COLORS[index % COLORS.length]}`}
                                        style={{
                                            clipPath: 'polygon(50% 100%, 19.96% 0%, 80.04% 0%)',
                                        transformOrigin: '50% 100%',
                                    }}
                                >
                                    <span className="mb-1 text-white">{TOPIC_ICONS[index % TOPIC_ICONS.length]}</span>
                                    <p className="text-[8px] font-black text-white/80 uppercase tracking-wider leading-none px-4">
                                        {topic.title.split(' ')[0]}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {/* Center Cap */}
                        <div className="absolute inset-0 m-auto w-12 h-12 bg-[#2C3E45] rounded-full z-10 border-4 border-[#F4F3EF] shadow-[0px_10px_30px_rgba(0,0,0,0.06)] flex items-center justify-center">
                            <div className="w-2 h-2 bg-white/80 rounded-full animate-ping" />
                        </div>
                    </div>
                </div>

                {/* Progress & Button */}
                <div className="w-full space-y-4 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-3 bg-[#EAE5DF] rounded-full overflow-hidden shadow-inner">
                            <div
                                className="h-full bg-gradient-to-r from-[#C86D51] to-[#4A7C59] rounded-full transition-all duration-1000 accelerated"
                                style={{ width: `${(questProgress / 4) * 100}%` }}
                            />
                        </div>
                        <span className="text-[10px] font-extrabold text-[#8B9DA8] whitespace-nowrap">{questProgress}/4 PARA CORONA</span>
                    </div>

                    <button
                        onClick={spin}
                        disabled={isSpinning}
                        className="cursor-pointer w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] disabled:opacity-40 transition-all flex items-center justify-center gap-3 group active:scale-95 accelerated"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isSpinning ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}><path d="M21 12a9 9 0 1 1-6.219-8.56" /><path d="M22 10V3h-7" /></svg>
                        <span className="text-sm uppercase tracking-wider">{isSpinning ? 'Girando...' : '¡GIRAR!'}</span>
                    </button>
                </div>
            </div>

            {/* Topic Reveal Popup */}
            {selectedTopic && topicIndex >= 0 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-up">
                    <div className="fixed inset-0 bg-[#2C3E45]/40 backdrop-blur-sm" onClick={() => { onSpinEnd(selectedTopic); setSelectedTopic(null); }} />
                    <div className="max-w-xs w-full bg-[#F4F3EF] rounded-[24px] p-6 sm:p-8 text-center relative z-10 animate-scale-in shadow-[0px_20px_60px_rgba(0,0,0,0.12)]">
                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 ${COLORS[topicIndex % COLORS.length]}`}>
                            <span className="text-white scale-[2]">{TOPIC_ICONS[topicIndex % TOPIC_ICONS.length]}</span>
                        </div>

                        <h3 className="text-2xl font-bold text-[#2C3E45] mb-2 font-heading">{selectedTopic.title}</h3>

                        <p className="text-[#8B9DA8] text-sm font-medium leading-relaxed mb-8 px-2">
                            {selectedTopic.description}
                        </p>

                        <button
                            onClick={() => { onSpinEnd(selectedTopic); setSelectedTopic(null); }}
                            className="w-full py-4 bg-[#2C3E45] text-white font-bold rounded-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] hover:bg-[#3a5260] transition-all active:scale-95 text-sm uppercase tracking-wider"
                        >
                            ¡COMENZAR!
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
