import React from 'react';
import { Tldraw, DefaultStylePanel } from 'tldraw';
import 'tldraw/tldraw.css';
import { useSelf } from '@liveblocks/react/suspense';
import { useStorageStore } from '../hooks/useStorageStore';

export function StorageTldraw() {
  const id = useSelf((me) => me.connectionId);
  const name = useSelf((me) => me.presence.name);

  const store = useStorageStore({
    user: { 
      id: String(id), 
      color: '#3B82F6', // Można wylosować kolor
      name: name || 'Anonim' 
    },
  });

  if (store.status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500 font-bold text-xl bg-gray-50">
        Inicjalizacja tablicy tldraw...
      </div>
    );
  }

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Tldraw
        store={store.store}
        components={{
          StylePanel: () => (
            <div style={{ display: "flex", flexDirection: "column", marginTop: 4 }}>
              <DefaultStylePanel />
            </div>
          ),
        }}
        autoFocus
      />
    </div>
  );
}
