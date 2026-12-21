'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { readState, writeState, initialState, State } from '@/lib/storage';

type Ctx = {
  state: State;
  setState: (s: State) => void;
  toast: (s: string) => void;
  ready: boolean;
};

const Context = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState0] = useState<State>(initialState);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setState0(readState());
    setReady(true);
  }, []);

  const setState = (s: State) => {
    setState0(s);
    writeState(s);
  };

  const toast = (s: string) => {
    setMessage(s);
    setTimeout(() => setMessage(''), 2800);
  };

  return (
    <Context.Provider value={{ state, setState, toast, ready }}>
      {children}
      {message && <div className="toast">{message}</div>}
    </Context.Provider>
  );
}

export function useApp() {
  const v = useContext(Context);
  if (!v) throw new Error('AppProvider missing');
  return v;
}
