
import React, { useState } from 'react';
 export default function Login({ onLogin }){ 
    const [email,setEmail]=useState('admin@acme.test'); 
    const [password,setPassword]=useState('password'); 
    const [error,setError]=useState(''); 
    async function submit(e){ e.preventDefault();
         setError('');
          try{ const res = await fetch('http://localhost:4000/auth/login',
            {method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({email,password})
        });

             if(!res.ok) throw new Error('Login failed'); 
             const data = await res.json(); onLogin(data.token);
             }
             // eslint-disable-next-line no-unused-vars
             catch(e)
             {
                 setError('Login failed'); } 
                } 
                return (
                    <div className="flex justify-center">
                <div className=' bg-[rgba(52,95,137,0.7)] p-10 rounded-lg mt-20 h-96 w-120'>
                    <h2 className=' flex justify-center text-white'>LOGIN</h2>
                <form className='' onSubmit={submit}>
                    <div className=''>
                       
                        <input className="border-2 m-3 border-gray-700 focus:border-pink-600 bg-white h-10 w-100 " value={email} onChange={e=>setEmail(e.target.value)} /></div>
                    <div>
                        <input className="border-2 m-3 border-gray-700 focus:border-pink-600 bg-white h-10 w-100" value={password} onChange={e=>setPassword(e.target.value)} type="password" /></div>
                  <button className="border px-4 py-2 rounded h-8 w-100 bg-slate-700 flex justify-center items-center">Login</button>
                    </form>
                    {error && <div className="error">{error}</div>}

                    </div>
                    </div>
                    
            ) }
