import React, { createContext, useContext, useState, useCallback } from 'react';
import { burstConfetti } from './confetti';

const ToastContext = createContext();
export function useToasts(){ return useContext(ToastContext); }

const emojiMap = {
  'Daily Habit Badges': '🌞',
  'Action-Specific Badges': '⚙️',
  'Special Achievements': '🌟',
  'Environmental Impact': '🌿',
  'Logged Action': '✅',
  'error': '❗',
  'Error': '❗'
};

export function ToastProvider({ children }){
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, message, category = 'Logged Action') => {
    const id = Date.now() + Math.random();
    const toast = { id, title, message, category };
    setToasts(t => [toast, ...t]);

    // only burst confetti for positive toasts (not for error)
    setTimeout(()=>{
      const canvas = document.getElementById('toast-confetti-canvas');
      try {
        if(category !== 'error' && category !== 'Error') burstConfetti(canvas);
      } catch(e){}
    }, 50);

    // default timeout (errors stay a little longer)
    const timeout = (category === 'error' || category === 'Error') ? 4500 : 3000;
    setTimeout(()=> setToasts(t => t.filter(x => x.id !== id)), timeout);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, toasts }}>
      {children}
      <canvas id="toast-confetti-canvas" className="fixed inset-0 pointer-events-none z-30"></canvas>
      <div className="fixed inset-0 flex flex-col items-center justify-center space-y-3 z-40 pointer-events-none">
        {toasts.map(t => {
          const isError = (t.category === 'error' || t.category === 'Error');
          return (
            <div key={t.id} className={`pointer-events-auto max-w-md w-11/12 ${isError ? 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800' : 'bg-white/95 dark:bg-gray-800/90 border border-green-200 dark:border-green-900'} backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg transform transition duration-300 ease-out animate-pop`}>
              <div className="flex items-center space-x-3">
                <div className="text-3xl">{emojiMap[t.category] || '🏅'}</div>
                <div className="flex-1 text-left">
                  <div className={`font-bold text-lg ${isError ? 'text-red-800 dark:text-red-100' : 'text-gray-900 dark:text-gray-100'}`}>{t.title}</div>
                  <div className={`text-sm mt-1 ${isError ? 'text-red-700 dark:text-red-200' : 'text-gray-600 dark:text-gray-300'}`}>{t.message}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes popIn { from { transform: scale(.85); opacity: 0 } to { transform: scale(1); opacity: 1 } } .animate-pop { animation: popIn 220ms ease-out; }`}</style>
    </ToastContext.Provider>
  );
}
