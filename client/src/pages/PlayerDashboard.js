import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import sessionService from '../services/sessionService';
import Spinner from '../components/Spinner';

function PlayerDashboard() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    sessionService.getAvailableSessions(token)
      .then(setSessions)
      .catch(err => toast.error('Could not fetch sessions.'))
      .finally(() => setIsLoading(false));
  }, [token]);

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1>Available Sport Sessions</h1><p>Find and join a match</p></section>
      <section>
        {sessions.length > 0 ? (
          sessions.map(session => (
            <div key={session._id} className='card'>
              <h3>{session.sport.name}</h3>
              <p><strong>Venue:</strong> {session.venue}</p>
              <p><strong>Date:</strong> {new Date(session.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {session.time}</p>
              <p><strong>Players Joined:</strong> {session.joinedPlayers.length}</p>
              <p><strong>Created By:</strong> {session.createdBy.name}</p>
              <Link to={`/session/${session._id}`} className='btn'>View Details</Link>
            </div>
          ))
        ) : (
          <p>No available sessions right now. Why not create one?</p>
        )}
      </section>
    </>
  );
}

export default PlayerDashboard;