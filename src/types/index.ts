export interface Alternative {
    id: string;
    text: string;
}

export interface Question {
    id: string;
    text: string;
    alternatives: Alternative[];
    correctAnswerId: string;
    explanation: string;
    hint: string;
    funFact: string;
    imageUrl?: string;
}

export interface Topic {
    id: string;
    title: string;
    description: string;
    icon?: string;
    questions: Question[];
    feynmanPrompt?: string;
}

export type AppState = 'WELCOME' | 'TOPIC_SELECTION' | 'QUIZ' | 'SUMMARY';

export interface UserSession {
    name: string;
    selectedTopicId: string | null;
    score: number;
    points: number; // Current points towards a challenge (0-4)
    neurons: number; // Global "neuron" count
    streak: number; // Current correct answer streak
    crowns: string[]; // List of topic IDs that have a crown
    currentQuestionIndex: number;
    answers: Record<string, string>; // questionId -> answerId
}
