import type { AppState, UserSession } from '../types';
import type { Reward } from '../data/gamification_data';

export interface QuizProgress {
    questionId: string;
    psychologyQuestionId: string | null;
    selectedId: string | null;
    showFeedback: boolean;
    feedbackTitle: string;
    feedbackMessage: string;
    showSecondChancePrompt: boolean;
    isMixedQuestion: boolean;
    hasUsedSecondChance: boolean;
    score: number;
    isMixedWin: boolean;
    correctCount: number;
    showChest: boolean;
    reward: Reward | null;
    showMiniChallenge: boolean;
    miniChallengeActive: boolean;
    timer: number;
}

export interface NeuroquestSave {
    version: 1;
    appState: AppState;
    session: UserSession;
    isCrownQuest: boolean;
    quiz: QuizProgress | null;
}

const SAVE_KEY = 'neuroquest_save_v1';

export function loadSave(): NeuroquestSave | null {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as NeuroquestSave;
        if (!parsed || parsed.version !== 1 || !parsed.session || !parsed.appState) return null;
        return parsed;
    } catch {
        return null;
    }
}

export function writeSave(save: NeuroquestSave): void {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {
        // Ignore storage errors (private mode, quota, etc.)
    }
}

export function clearSave(): void {
    try {
        localStorage.removeItem(SAVE_KEY);
    } catch {
        // Ignore storage errors
    }
}
