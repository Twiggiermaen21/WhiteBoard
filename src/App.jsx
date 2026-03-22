import React, { useState } from 'react';
import {
  LiveblocksProvider,
  RoomProvider,
  ClientSideSuspense,
  useStorage,
  useMutation,
} from '@liveblocks/react/suspense';
import { LiveMap } from '@liveblocks/client';
import { StorageTldraw } from './components/StorageTldraw';

export default function App() {
  const [boardName, setBoardName] = useState('');
  const [password, setPassword] = useState('');
  const [userName, setUserName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!boardName.trim()) return setError('Nazwa tablicy nie może być pusta!');
    if (!userName.trim()) return setError('Twoje imię nie może być puste!');
    if (!password.trim()) return setError('Hasło nie może być puste!');

    setIsLoggedIn(true);
    setError('');
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Wirtualna Tablica</h1>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Twoje Imię</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Jan Kowalski"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isCreating ? 'Nazwa Nowej Tablicy' : 'ID Istniejącej Tablicy'}
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                value={boardName}
                onChange={(e) => setBoardName(e.target.value)}
                placeholder="moja-tablica"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isCreating ? 'Ustaw Hasło' : 'Hasło Dostępu'}
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wpisz hasło"
              />
            </div>
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
            <button
              type="submit"
              className={`mt-2 w-full text-white font-bold py-2.5 px-4 rounded-lg transition-colors shadow-md ${
                isCreating ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isCreating ? '✨ Utwórz i Dołącz' : 'Dołącz'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors underline underline-offset-4"
            >
              {isCreating ? 'Masz już pokój? Dołącz tutaj' : 'Chcesz stworzyć własny pokój? Kliknij tutaj'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <LiveblocksProvider publicApiKey={import.meta.env.VITE_LIVEBLOCKS_PUBLIC_KEY}>
      <RoomProvider
        id={boardName}
        initialPresence={{ name: userName }}
        initialStorage={{
          records: new LiveMap(),
          roomPassword: null, 
        }}
      >
        <ClientSideSuspense
          fallback={<div className="flex h-screen items-center justify-center text-gray-500 font-bold text-xl">Łączenie...</div>}
        >
          <RoomShield password={password} onExit={() => setIsLoggedIn(false)} />
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}

function RoomShield({ password, onExit }) {
  const roomPassword = useStorage((root) => root.roomPassword);
  
  const setRoomPassword = useMutation(({ storage }, pwd) => {
    storage.set('roomPassword', pwd);
  }, []);

  React.useEffect(() => {
    if (roomPassword === null) {
      setRoomPassword(password);
    }
  }, [roomPassword, password, setRoomPassword]);

  if (roomPassword !== null && roomPassword !== password) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 p-4 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm border border-red-100">
          <div className="text-4xl mb-4">🚫</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Błędne hasło</h2>
          <p className="text-gray-600 mb-6">Podane hasło nie zgadza się z hasłem pokoju.</p>
          <button
            onClick={onExit}
            className="w-full bg-gray-800 hover:bg-black text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Wróć
          </button>
        </div>
      </div>
    );
  }

  return <StorageTldraw />;
}
