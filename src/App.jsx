import React, { useState } from 'react';
import { SimpleWhiteboard } from './components/SimpleWhiteboard';

export default function App() {
  const [boardName, setBoardName] = useState('');
  const [userName, setUserName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!boardName.trim()) return setError('Nazwa tablicy nie może być pusta!');
    if (!userName.trim()) return setError('Twoje imię nie może być puste!');

    setIsLoggedIn(true);
    setError('');
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
          <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">WhiteBoard</h1>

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
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
            <button
              type="submit"
              className={`mt-2 w-full text-white font-bold py-2.5 px-4 rounded-lg transition-colors shadow-md ${
                isCreating ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isCreating ? '✨ Utwórz' : 'Wejdź'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors underline underline-offset-4"
            >
              {isCreating ? 'Chcesz dołączyć? Kliknij tutaj' : 'Chcesz stworzyć własną? Kliknij tutaj'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <SimpleWhiteboard />;
}
