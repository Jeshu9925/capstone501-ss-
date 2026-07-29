import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import sessionService from '../services/sessionService';
import Spinner from '../components/Spinner';

function AdminReports() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    sessionService.getSessionReports(token)
      .then(setSessions)
      .catch(err => toast.error('Failed to fetch reports.'))
      .finally(() => setIsLoading(false));
  }, [token]);

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1>Session Reports</h1><p>Overview of all created sessions</p></section>
      {sessions.map(s => (
        <div key={s._id} className='card'>
            <h3>{s.sport.name} on {new Date(s.date).toLocaleDateString()}</h3>
            <p><strong>Status:</strong> {s.status}</p>
            <p><strong>Creator:</strong> {s.createdBy.name}</p>
            <p><strong>Players Joined:</strong> {s.joinedPlayers.length}</p>
            <ul>
                {s.joinedPlayers.map(p => <li key={p._id} style={{fontSize: '14px'}}>{p.name}</li>)}
            </ul>
        </div>
      ))}
    </>
  );
}

export default AdminReports;