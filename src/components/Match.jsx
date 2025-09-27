import React, {useState, useEffect} from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';

export default function Match({ user }) {
// ^^^^^ ENSURE 'export default' IS HERE

  const [matches, setMatches] = useState([]);
  const [loading,setLoading] = useState(false);

  // Core Matching Logic
  const fetchMatches = async ()=>{
    try{
      setLoading(true);
      const qSnap = await getDocs(collection(db,'users'));
      const all = qSnap.docs.map(d => ({ id: d.id, ...d.data() }));

      // Get the skills the current user wants to learn (normalized)
      const myLearn = (user.learn || '').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);

      // Filter the list to find people who teach what you want to learn
      const res = all.filter(u => {
        if(u.uid === user.uid) return false; // Don't match self
        if (!u.teach) return false;

        const teachWords = (u.teach || '').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);

        // Match if any of your 'learn' skills overlap with their 'teach' skills
        return myLearn.some(l=> teachWords.includes(l));
      });
      setMatches(res);
    }catch(e){
      console.error(e);
      alert('Error fetching matches');
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=> { fetchMatches(); }, [user]);

  // Endorsement Logic
  const endorse = async (targetId, currentEndorsements) => {
    try{
      const ref = doc(db, 'users', targetId);
      const newCount = (currentEndorsements || 0) + 1;

      // Update endorsements and check for badge (3 endorsements = badge)
      await updateDoc(ref, { 
        endorsements: newCount,
        badge: newCount >= 3 
      });
      alert(`Endorsed! ${newCount}/3 for Mentor Badge.`);
      fetchMatches(); // Refresh the list to update counts
    }catch(e){
      console.error(e);
      alert('Error endorsing');
    }
  };

  return (
    <div className="container py-4">
      <h2 className="h5 mb-3">Matches</h2>
      {loading && <div>Loading…</div>}
      {!loading && matches.length===0 && <div>No matches found yet. Have you saved your 'learn' skills in Profile?</div>}
      {matches.map(m => (
        <div key={m.id} className="card mb-2 p-3">
          <div className="d-flex justify-content-between">
            <div>
              <strong>{m.name}</strong>
              <div className="small">Teaches: {m.teach}</div>
            </div>
            <div className="text-end">
              <div>Endorsements: {m.endorsements || 0}</div>
              {m.badge && <div className='text-success fw-bold'>🏅 Mentor Badge!</div>}
              <button onClick={()=>endorse(m.uid || m.id, m.endorsements)} className="btn btn-primary btn-sm mt-2">Endorse</button>
            </div>
          </div>
        </div>
      ))}
      <button onClick={fetchMatches} className="btn btn-outline-secondary btn-sm">Refresh Matches</button>
    </div>
  );
}