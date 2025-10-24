import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useToasts } from '../components/ToastContext';
import MiniDashboard from '../components/MiniDashboard';

export default function ActionsCatalog() {
  const [repeatable, setRepeatable] = useState([]);
  const [onetime, setOnetime] = useState([]);
  const [selectedRepeatableCategory, setSelectedRepeatableCategory] = useState('');
  const [selectedOneTimeCategory, setSelectedOneTimeCategory] = useState('');
  const { addToast } = useToasts();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // track which one-time actions the current user has already logged (by action name)
  const [loggedOneTimeNames, setLoggedOneTimeNames] = useState(new Set());

  useEffect(() => {
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    axios.get(API + '/api/actions/repeatable')
      .then(r => setRepeatable(r.data))
      .catch(() => {});

    axios.get(API + '/api/actions/onetime')
      .then(r => setOnetime(r.data))
      .catch(() => {});

    // also fetch user's logged actions if signed in
    fetchUserLoggedActions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchUserLoggedActions(){
    try{
      const token = localStorage.getItem('token');
      if(!token) return;
      const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const res = await axios.get(API + '/api/users/me', { headers: { Authorization: 'Bearer ' + token } });
      const me = res.data;
      if(me && Array.isArray(me.actions)){
        const names = new Set(me.actions.map(a => a.actionName || a.actionName /* fallback */).filter(Boolean));
        setLoggedOneTimeNames(names);
      }
    }catch(e){
      // ignore
    }
  }

  const logAction = async (action, type) => {
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    const token = localStorage.getItem('token');
    if (!token) {
      addToast('Please sign in', 'You must sign in to log actions', 'error');
      return;
    }

    // If this is a one-time action and user already logged it, show toast and stop
    if (type === 'onetime' && loggedOneTimeNames.has(action.name)) {
      addToast('Already logged', 'You can only log this action once.', 'error');
      return;
    }

    try {
      const res = await axios.post(
        API + '/api/actions/log',
        { actionId: action._id, actionName: action.name, score: action.score, type },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      // update UI / badges
      if (res.data && res.data.newBadges && res.data.newBadges.length > 0) {
        for (const b of res.data.newBadges) {
          addToast('New Badge Earned: ' + b.name, b.description, b.category || 'Special Achievements');
          setRefreshTrigger((prev) => prev + 1);
        }
      } else {
        addToast('Action logged', action.name + ' — ' + action.score + ' pts', 'Logged Action');
        setRefreshTrigger((prev) => prev + 1);
      }

      // If a one-time action was logged successfully, add it to the local set so UI updates instantly
      if (type === 'onetime') {
        setLoggedOneTimeNames(prev => {
          const next = new Set(prev);
          next.add(action.name);
          return next;
        });
      }
    } catch (err) {
      addToast('Logging failed', err.response?.data?.error || err.message || 'Unknown error', 'error');
    }
  };

  const repeatableCategories = [...new Set(repeatable.map(a => a.category))];
  const oneTimeCategories = [...new Set(onetime.map(a => a.category))];

  const filteredRepeatable = selectedRepeatableCategory
    ? repeatable.filter(a => a.category === selectedRepeatableCategory)
    : [];
  const filteredOneTime = selectedOneTimeCategory
    ? onetime.filter(a => a.category === selectedOneTimeCategory)
    : [];

  return (
    <div className="flex flex-col md:flex-row max-w-7xl mx-auto p-6 gap-0 pt-1 md:gap-x-12 md:items-stretch">
      <div className="md:w-2/3 w-full relative min-h-screen order-last md:order-first">
        <section>
          <h3 className="text-2xl font-bold mb-4 md:pt-4">Repeatable Actions</h3>

          <select
            value={selectedRepeatableCategory}
            onChange={(e) => setSelectedRepeatableCategory(e.target.value)}
            className="w-full p-3 mb-6 border rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="">Select a category</option>
            {repeatableCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {selectedRepeatableCategory && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRepeatable.map(a => (
                <div key={a._id} className="p-4 border rounded-xl bg-white dark:bg-gray-800 flex justify-between shadow hover:shadow-lg transition">
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-gray-100">{a.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{a.category}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-600 font-bold">{a.score} pts</div>
                    <button
                      onClick={() => logAction(a, 'repeatable')}
                      className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Log
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h3 className="text-2xl font-bold mb-4">One-Time Actions</h3>

          <select
            value={selectedOneTimeCategory}
            onChange={(e) => setSelectedOneTimeCategory(e.target.value)}
            className="w-full p-3 mb-6 border rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="">Select a category</option>
            {oneTimeCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {selectedOneTimeCategory && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredOneTime.map(a => {
                const alreadyLogged = loggedOneTimeNames.has(a.name);
                return (
                  <div key={a._id} className="p-4 border rounded-xl bg-white dark:bg-gray-800 flex justify-between shadow hover:shadow-lg transition">
                    <div>
                      <div className="font-semibold text-gray-800 dark:text-gray-100">{a.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">{a.category}</div>
                      {alreadyLogged && (
                        <div className="mt-2 text-sm text-green-600">You already logged this action</div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-green-600 font-bold">{a.score} pts</div>
                      <button
                        onClick={() => logAction(a, 'onetime')}
                        className={`mt-2 px-3 py-1 rounded ${alreadyLogged ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
                      >
                        {alreadyLogged ? 'Logged' : 'Log'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
      <div className="hidden md:block w-px bg-gray-300 dark:bg-gray-700 md:order-2"></div>
      <div className="md:w-1/3 w-full relative md:min-h-screen order-first md:order-last">
        <MiniDashboard refreshTrigger={refreshTrigger}/>
      </div>
    </div>
  );
}
