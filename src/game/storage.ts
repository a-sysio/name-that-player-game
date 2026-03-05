import type { GameState } from "./types.ts";

const KEY = "name-that-players-save-v1";

export function saveGameState(state: GameState) {
    const payload: GameState = { ...state, savedAt: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(payload));
}

export function loadGameState(): GameState | null {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    try {
        const parsed = JSON.parse(raw);
        if (parsed?.version !== 1) return null;
        return parsed;
    } catch {
        return null;
    }
}

export function clearGameState() {
    localStorage.removeItem(KEY);
}