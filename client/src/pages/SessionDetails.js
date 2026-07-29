import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import sessionService from '../services/sessionService';
import Spinner from '../components/Spinner';

function SessionDetails() {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { token, _id: userId } = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    sessionService.getSessionDetails(sessionId, token)
      .then(setSession)
      .catch(err => {
        toast.error('Could not fetch session details.');
        navigate('/dashboard');
      })
      .finally(() => setIsLoading(false));
  }, [sessionId, token, navigate]);

  const handleJoin = () => {
    setIsLoading(true);
    sessionService.joinSession(sessionId, token)
      .then(updatedSession => {
        setSession(updatedSession);
        toast.success('Successfully joined the session!');
      })
      .catch(err => toast.error(err.response?.data?.message || 'Failed to join session.'))
      .finally(() => setIsLoading(false));
  };

  const handleCancel = () => {
    const reason = prompt("Please enter the reason for cancellation:");
    if (reason) {
        setIsLoading(true);
        sessionService.cancelSession(sessionId, reason, token)
          .then(updatedSession => {
            setSession(updatedSession);
            toast.warn('Session has been cancelled.');
          })
          .catch(err => toast.error(err.response?.data?.message || 'Failed to cancel session.'))
          .finally(() => setIsLoading(false));
    }
  };

  if (isLoading || !session) return <Spinner />;

  const isCreator = session.createdBy._id === userId;
  const hasJoined = session.joinedPlayers.some(p => p._id === userId);

  return (
    <>
      <section className='heading'>
        <h1>{session.sport.name}</h1>
        <p>Session Details</p>
      </section>
      <div className='card'>
        <p><strong>Status:</strong> <span style={{textTransform: 'capitalize', color: session.status === 'cancelled' ? 'red' : 'green'}}>{session.status}</span></p>
        {session.status === 'cancelled' && <p><strong>Reason:</strong> {session.cancellationReason}</p>}
        <p><strong>Venue:</strong> {session.venue}</p>
        <p><strong>Date & Time:</strong> {new Date(session.date).toLocaleDateString()} at {session.time}</p>
        <p><strong>Created By:</strong> {session.createdBy.name}</p>
        <hr style={{margin: '20px 0'}} />
        <h3>Players Joined ({session.joinedPlayers.length})</h3>
        <ul>
          {session.joinedPlayers.map(player => <li key={player._id}>{player.name} ({player.email})</li>)}
        </ul>
        <hr style={{margin: '20px 0'}} />
        {!hasJoined && session.status === 'scheduled' && (
          <button onClick={handleJoin} className='btn'>Join Session</button>
        )}
        {isCreator && session.status === 'scheduled' && (
          <button onClick={handleCancel} className='btn btn-danger' style={{marginLeft: '10px'}}>Cancel Session</button>
        )}
      </div>
    </>
  );
}

export default SessionDetails;