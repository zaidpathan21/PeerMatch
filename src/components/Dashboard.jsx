import React from 'react';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function Dashboard({ user }) { 
// ^^^^^ This must be the first line of the function!

  // Demo function to pre-populate database with fake users for a quick demo
  const seedDemo = async () => {
    const samples = [
      { uid: 'seed1', name: 'Priya', teach: 'python, dsa', learn: 'guitar', endorsements:2, badge:false },
      { uid: 'seed2', name: 'Rahul', teach: 'guitar', learn: 'dsa', endorsements:1, badge:false },
      { uid: 'seed3', name: 'Neha', teach: 'dsa, math', learn: 'python', endorsements:3, badge:true }
    ];
    for(const s of samples){
      await setDoc(doc(db, 'users', s.uid), s);
    }
    alert('Seeded demo users! Now check the Match page.');
  };

  return (
    <div className="container py-4">
      <div className="card p-3">
        <h2 className="h5">Dashboard</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Teach:</strong> {user.teach || '—'}</p>
        <p><strong>Learn:</strong> {user.learn || '—'}</p>
        <p><strong>Total Endorsements:</strong> {user.endorsements || 0}</p>
        {user.badge && <div className='alert alert-success mt-3'>🏅 **Congratulations! You have earned a Mentor Badge!**</div>}

        <p className='mt-4'>Use the button below to populate the database with demo profiles so you can test the matching feature immediately.</p>
        <button onClick={seedDemo} className="btn btn-secondary mt-1">Seed Demo Users</button>
      </div>
    </div>
  );
}