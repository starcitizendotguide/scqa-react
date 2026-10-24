import { useSyncExternalStore } from 'react';

import { getCookie, setCookie } from './useCookieState';

const COOKIE = 'show-original';
const EVENT = 'starfarer:show-original';

const subscribe = (changed: () => void) => {
	window.addEventListener(EVENT, changed);
	return () => window.removeEventListener(EVENT, changed);
};

// --- translated answers as said instead of in English: one choice for every card on every page, kept in a cookie like
// the other switches; English while pre-rendering and during hydration
export function useShowOriginal(): [boolean, (on: boolean) => void] {
	const on = useSyncExternalStore(subscribe, () => getCookie(COOKIE) === 'true', () => false);
	const set = (value: boolean) => {
		setCookie(COOKIE, JSON.stringify(value));
		window.dispatchEvent(new Event(EVENT));
	};
	return [on, set];
}
