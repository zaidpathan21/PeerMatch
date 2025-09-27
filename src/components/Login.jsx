import React, {useState} from 'react';
import { setDoc, doc } from 'firebase/firestore'; 
import { db } from '../firebase'; 
// import { initializeApp } from "firebase/app";

export default function Login({setUser}){
  const [name,setName]=useState('');
  const [accessCode,setAccessCode]=useState('');

  const login=()=>{
    // Check if code is correct (Hackathon access code)
    if(accessCode.trim() !== 'PEERMATCH2025'){ alert('Invalid access code'); return;}
    if(!name.trim()){ alert('Enter your name'); return; }
    
    // Create a simple local user object
    const uid = Date.now().toString();
    const newUser = { uid, name, teach: '', learn: '', endorsements: 0, badge: false };
    
    // Save to browser storage & main app state
    setUser(newUser);
    localStorage.setItem('pm_user', JSON.stringify(newUser));

    // Create initial document in Firestore
    setDoc(doc(db, 'users', uid), { uid, name, teach: '', learn: '', endorsements: 0, badge: false });
  };

  return (
    <div className="container d-flex vh-100 align-items-center justify-content-center">
      <div className="card p-4" style={{maxWidth: '420px', width: '100%'}}>
        <h1 className="h4 mb-3">PeerMatch — College Access Login</h1>
        <input className="form-control mb-2" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="form-control mb-3" placeholder="Access code" value={accessCode} onChange={e=>setAccessCode(e.target.value)} />
        <div className="d-flex gap-2">
          <button onClick={login} className="btn btn-primary me-2">Enter</button>
          <button onClick={() => { setName('DemoStudent'); setAccessCode('PEERMATCH2025'); }} className="btn btn-outline-secondary">Autofill</button>
        </div>
        <small className="text-muted mt-2 d-block">Use code <strong>PEERMATCH2025</strong> for the hackathon demo.</small>
      </div>
    </div>
  );
}