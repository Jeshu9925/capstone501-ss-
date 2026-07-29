import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import sessionService from '../services/sessionService';
import Spinner from '../components/Spinner';

function MySessions() {
  const [created, setCreated] = useState([]);
  const [joined, setJoined] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    Promise.all([
      sessionService.getMyCreatedSessions(token),
      sessionService.getMyJoinedSessions(token),
    ])
    .then(([createdData, joinedData]) => {
      setCreated(createdData);
      setJoined(joinedData);
    })
    .catch(err => toast.error('Could not fetch your sessions.'))
    .finally(() => setIsLoading(false));
  }, [token]);
  
  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1>My Sessions</h1><p>Manage the sessions you've created or joined</p></section>
      
      <h2>Sessions I've Created</h2>
      {created.length > 0 ? created.map(s => (
        <div key={s._id} className='card'>
            <h3>{s.sport.name} <span style={{fontSize: '14px', color: s.status === 'cancelled' ? 'red' : 'green'}}>({s.status})</span></h3>
            <p><strong>Venue:</strong> {s.venue}</p>
            <Link to={`/session/${s._id}`} className='btn'>View Details</Link>
        </div>
      )) : <p>You haven't created any sessions.</p>}
      
      <h2 style={{marginTop: '40px'}}>Sessions I've Joined</h2>
      {joined.length > 0 ? joined.map(s => (
        <div key={s._id} className='card'>
            <h3>{s.sport.name}</h3>
            <p><strong>Created By:</strong> {s.createdBy.name}</p>
            <Link to={`/session/${s._id}`} className='btn'>View Details</Link>
        </div>
      )) : <p>You haven't joined any sessions.</p>}
    </>
  );
}

export default MySessions;