import { useCallback, useEffect, useReducer, useRef } from "react";
import { hashToRoute, isUrlInSync, routeToHash } from "../lib/route";
import { createInitialState, tabsReducer } from "../lib/tabs";
type NavMode = "push" | "replace";
export function useTabs() {
    const [state, dispatch] = useReducer(tabsReducer, window.location.hash, createInitialState);

    const navMode = useRef<NavMode>("push");

    useEffect(() => {
        const onHashChange = () => {
            dispatch({ type: "open", id: hashToRoute(window.location.hash) });
        };
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    useEffect(() => {
        const { hash, pathname, search } = window.location;
        const mode = navMode.current;
        navMode.current = "push";
        if (isUrlInSync(hash, state.activeId)) return;

        const url =
            pathname + search + (state.activeId === null ? "" : routeToHash(state.activeId));
        if (mode === "replace") window.history.replaceState(null, "", url);
        else window.history.pushState(null, "", url);
    }, [state.activeId]);

    const activeId = state.activeId;

    const open = useCallback((id: string) => {
        navMode.current = "push";
        dispatch({ type: "open", id });
    }, []);

    const close = useCallback(
        (id: string) => {
            if (id === activeId) navMode.current = "replace";
            dispatch({ type: "close", id });
        },
        [activeId],
    );

    return { activeId: state.activeId, tabs: state.tabs, open, close };
}
