import { hashToRoute } from "./route";

export interface TabsState {
    tabs: string[];
    activeId: string | null;
}

export type TabsAction = { type: "open"; id: string } | { type: "close"; id: string };

export function createInitialState(hash: string): TabsState {
    const id = hashToRoute(hash);
    return { tabs: [id], activeId: id };
}

export function tabsReducer(state: TabsState, action: TabsAction): TabsState {
    switch (action.type) {
        case "open": {
            if (state.tabs.includes(action.id)) {
                if (state.activeId === action.id) return state;
                return { ...state, activeId: action.id };
            }
            return { tabs: [...state.tabs, action.id], activeId: action.id };
        }
        case "close": {
            const index = state.tabs.indexOf(action.id);
            if (index === -1) return state;
            const tabs = state.tabs.filter((id) => id !== action.id);
            if (state.activeId !== action.id) return { ...state, tabs };
            const next = state.tabs[index + 1] ?? state.tabs[index - 1] ?? null;
            return { tabs, activeId: next };
        }
    }
}
