'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const lisbonToday = () =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date());

/** Dia de hoje em Portugal (AAAA-MM-DD); null até a página carregar no browser. */
export const useToday = () => useSyncExternalStore(subscribe, lisbonToday, () => null);
