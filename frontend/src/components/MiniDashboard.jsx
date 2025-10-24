import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MiniDashboard({ refreshTrigger }) {
  const [me, setMe] = useState(null);
  const [badgeMap, setBadgeMap] = useState({});

  const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  const fetchData = async () => {
    const token = localStorage.getItem('token');

    if (token) {
      try {
        const userRes = await axios.get(API + '/api/users/me', {
          headers: { Authorization: 'Bearer ' + token },
        });
        setMe(userRes.data);

        const badgesRes = await axios.get(API + '/api/badges');
        const map = {};
        for (const b of badgesRes.data) map[b.id] = b.name;
        setBadgeMap(map);
      } catch (err) {
        console.error('MiniDashboard fetch failed:', err);
        setMe(null);
      }
    } else {
      setMe(null);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refreshTrigger]);

  return (
    <div
      className="
        md:absolute top-[40%] bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:sticky text-center w-full mb-0
      "
    >
      {!me ? (
        <p className="text-gray-600 dark:text-gray-300 font-medium">Please sign in</p>
      ) : (
        <>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
            {me.username}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Total Points:{' '}
            <span className="font-bold text-green-600">{me.totalPoints}</span>
          </p>

          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">Badges</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {me.badges && me.badges.length > 0 ? (
              me.badges.map((b) => (
                <div
                  key={b}
                  title={badgeMap[b] || 'Badge'}
                  className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full shadow-sm dark:bg-green-900/20 dark:text-green-300"
                >
                  {badgeMap[b] || b}
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-300">No badges yet</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
