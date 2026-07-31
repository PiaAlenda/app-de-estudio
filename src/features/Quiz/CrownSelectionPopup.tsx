import type { Topic } from '../../types';
import { topics } from '../../data/anatomy_data';

interface Props {
    onSelect: (topic: Topic) => void;
    wonCrowns: string[];
}

export const CrownSelectionPopup = ({ onSelect, wonCrowns }: Props) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-up">
            <div className="fixed inset-0 bg-[#2C3E45]/40 backdrop-blur-sm" />

            <div className="max-w-md w-full bg-[#E2E8E4] rounded-[24px] p-8 text-center relative z-10 animate-scale-in shadow-[0px_20px_60px_rgba(0,0,0,0.06)]">
                <div className="w-20 h-20 bg-[#C86D51]/10 rounded-[24px] flex items-center justify-center text-[#C86D51] mx-auto mb-6 animate-float">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /><path d="M12 17H12" /></svg>
                </div>

                <h2 className="text-xs font-bold text-[#C86D51] uppercase tracking-wider mb-3">Desafío por la Corona</h2>
                <h1 className="text-2xl font-bold text-[#2C3E45] mb-3 leading-tight font-heading">
                    Elegí tu módulo
                </h1>
                <p className="text-[#8B9DA8] mb-8 text-sm font-medium">
                    Seleccioná el tema por el cual querés ganar la corona. Si perdés, tu progreso se reinicia.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                    {topics.map((topic) => {
                        const hasCrown = wonCrowns.includes(topic.id);
                        return (
                            <button
                                key={topic.id}
                                disabled={hasCrown}
                                onClick={() => onSelect(topic)}
                                className={`p-5 rounded-[24px] border-2 flex flex-col items-center justify-center gap-2 transition-all duration-300 relative
                                    ${hasCrown
                                        ? 'border-[#E2E8E4] bg-[#EAE5DF] opacity-40 cursor-not-allowed'
                                        : 'border-[#F4F3EF] bg-[#F4F3EF] hover:border-[#C86D51]/30 hover:bg-white active:scale-95'}
                                `}
                            >
                                {topic.id === 'biologia-cerebro' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 2-2 3-4 5-2-2-4-3-4-5a4 4 0 0 1 4-4z"/><path d="M12 12v4"/><path d="M6 22c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>
                                ) : topic.id === 'piaget' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 22c0-4 3.6-8 8-8s8 4 8 8"/><path d="M20 8l-4 4"/><path d="M4 8l4 4"/></svg>
                                ) : topic.id === 'fases-vida' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
                                ) : topic.id === 'logica-pensamiento' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>
                                ) : topic.id === 'vinculos-sociedad' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                                )}
                                <span className="text-[10px] font-bold text-[#2C3E45] uppercase tracking-tight leading-tight">
                                    {topic.title.split(' ').pop()}
                                </span>
                                {hasCrown && (
                                    <div className="absolute top-2 right-2 text-[#C86D51]">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" /></svg>
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>

                <p className="text-[10px] font-bold text-[#BCC8D0] uppercase tracking-wider">
                    ¿Estás listo para el recall extremo?
                </p>
            </div>
        </div>
    );
};
