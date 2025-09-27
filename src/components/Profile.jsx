import React, {useState, useEffect} from 'react';
import { db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function Profile({ user, setUser }) {
// ^^^^^ ENSURE 'export default' IS HERE

  const [teach,setTeach]=useState('');
  const [learn,setLearn]=useState('');
  const [loading,setLoading]=useState(false);

  useEffect(()=>{
    const load = async ()=>{
      try{
        const ref = doc(db,'users', user.uid);
        const snap = await getDoc(ref);
        if(snap.exists()){
          const data = snap.data();
          setTeach(data.teach || '');
          setLearn(data.learn || '');
          // Update local user state with data from Firestore
          setUser(prev=> ({...prev, endorsements: data.endorsements||0, badge: data.badge||false, teach: data.teach, learn: data.learn}));
        }
      }catch(e){
        console.error(e);
      }
    };
    if (user && user.uid) load();
  },[user.uid, setUser]);

  const saveProfile = async ()=>{
    setLoading(true);
    const ref = doc(db,'users', user.uid);
    // Write/update the document in Firestore
    await setDoc(ref, {
      uid: user.uid,
      name: user.name,
      teach,
      learn,
      endorsements: (user.endorsements||0),
      badge: user.badge || false
    }, { merge: true }); // Merge ensures we don't overwrite existing endorsements/badges

    // Update the local state
    setUser(prev => ({...prev, teach, learn}));
    setLoading(false);
    alert('Profile saved');
  };

  return (
    <div className="container py-4">
      <div className="card p-3">
        <h2 className="h5">Create / Edit Profile</h2>
        <div className="mb-2"><label className="form-label">Name</label><div>{user.name}</div></div>
        <div className="mb-2">
          <label className="form-label">Skills you can teach (comma separated)</label>
          <input value={teach} onChange={e=>setTeach(e.target.value)} className="form-control" />
        </div>
        <div className="mb-2">
          <label className="form-label">Skills you want to learn (comma separated)</label>
          <input value={learn} onChange={e=>setLearn(e.target.value)} className="form-control" />
        </div>
        <button onClick={saveProfile} disabled={loading} className="btn btn-success">{loading ? 'Saving...' : 'Save Profile'}</button>
      </div>
    </div>
  );
}