import React, {useState} from 'react';
import axios from 'axios';
export default function Signup(){
  const [username,setUsername]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const handle = async (e)=>{
    e.preventDefault();
    try{
      const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const res = await axios.post(API + '/api/auth/signup',{ username, email, password });
      alert('Account created: ' + res.data.user.username);
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    }catch(err){ alert('Signup failed: ' + (err.response?.data?.error || err.message)); }
  };
  return (
    <div className="flex items-center justify-center w-full h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">Sign up</h2>
      <form onSubmit={handle} className="space-y-5">
        <input className="w-full border p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="w-full border p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full border p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} type="password" />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Sign up</button>
      </form>
      </div>
    </div>
  );
}
