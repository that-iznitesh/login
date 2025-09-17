
import React, { useState } from 'react';
 import Login from './pages/Login';
  import Notes from './pages/Notes';
 
  export default function App(){


     const [token, setToken] = useState(localStorage.getItem('token')||''); 
    const [user, setUser] = useState(token?JSON.parse(atob(token.split('.')[1])):null); 
    function onLogin(tok){ 
        localStorage.setItem('token', tok);
         setToken(tok);
          setUser(JSON.parse(atob(tok.split('.')[1]))); 
        } 
        function onLogout(){ 
            localStorage.removeItem('token');
             setToken(''); setUser(null);
             }
              if(!token) return <Login onLogin={onLogin}/>;
             return (
               <>
                 <Notes token={token} user={user} onLogout={onLogout}/>
               </>
             );
             }

