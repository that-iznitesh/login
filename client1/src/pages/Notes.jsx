
import React, { useState, useEffect } from 'react'; 
export default function Notes({ token, user, onLogout })
{ 
    const [notes,setNotes]=useState([]);
     const [title,setTitle]=useState(''); const [content,setContent]=useState('');
      const [error,setError]=useState(''); 
      async function load(){ const res = await fetch('http://localhost:4000/notes',
        {headers:{Authorization:`Bearer ${token}`}}); 
        if(res.ok) setNotes(await res.json()); 
    } useEffect(()=>{ load(); }, []); 
    async function createNote(e){
         e.preventDefault(); setError('');
          try{
             const res = await fetch('http://localhost:4000/notes',{method:'POST',headers:{'Content-Type':'application/json', Authorization:`Bearer ${token}`},body:JSON.stringify({title,content})}); 
             if(res.status===403){ 
                setError('Note limit reached — Upgrade to Pro'); return; 
            } 
            if(!res.ok) 
                throw new Error('Create failed'); 
            setTitle(''); 
            setContent(''); 
            load(); 
        }catch(e){ 
            setError('Create failed'); } 
        } async function del(id){
             await fetch('http://localhost:4000/notes/'+id,
                {method:'DELETE',headers:{Authorization:`Bearer ${token}`}});
                 load();
                 } 
                 async function upgrade(){ 
                    const slug = user.tenant; 
                    const res = await fetch(`http://localhost:4000/tenants/${slug}/upgrade`,
                        {method:'POST',headers:{Authorization:`Bearer ${token}`}});
                         if(res.ok)
                             alert('Upgraded');
                             load();
                             } 
                             return (
                             <div><h2>Notes — Tenant: {user.tenant} — Role: {user.role}</h2>
                             <button onClick={onLogout}>Logout</button>
                             <button onClick={upgrade} style={{marginLeft:10}}>Upgrade to Pro</button>
                             <form onSubmit={createNote}>
                                <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="title" required/><br/>
                                <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="content" required/>
                                    <br/>
                                    <button>Create</button>
                                    </form>
                                    {error && <div className="error">{error}</div>}
                                    <div>{notes.map(n=><div key={n._id} className="note">
                                        <strong>{n.title}</strong>
                                        <p>{n.content}</p>
                                            <button onClick={()=>del(n._id)}>Delete</button>
                                            </div>)}
                                    </div>
                                            </div> )}
