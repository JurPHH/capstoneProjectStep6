import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Leaderboard(){
  const [list,setList]=useState([]);
  useEffect(()=>{
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    axios.get(API + '/api/leaderboard').then(r=>setList(r.data)).catch(()=>{});
  },[]);
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Leaderboard</h2>
      <ol className="space-y-2">
        {list.map((u,idx)=> (
          <li key={u._id} className="p-3 border rounded flex justify-between bg-white dark:bg-gray-800">
            <div><strong>#{idx+1}</strong> <span className="text-gray-800 dark:text-gray-100">{u.username}</span></div>
            <div className="font-bold text-green-600">{u.totalPoints || 0} pts</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
