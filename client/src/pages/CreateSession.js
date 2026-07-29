import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import sportService from '../services/sportService';
import sessionService from '../services/sessionService';
import Spinner from '../components/Spinner';

function CreateSession() {
  const [sports, setSports] = useState([]);
  const [formData, setFormData] = useState({ sport: '', venue: '', date: '', time: '', neededPlayers: 0 });
  const [customSport, setCustomSport] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { token } = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    const defaults = ['Cricket', 'Kabbadi', 'Hockey', 'Football'];
    sportService.getSports(token)
      .then(apiSports => {
        // merge defaults with apiSports, avoid duplicates (case-insensitive)
        const existingNames = new Set(apiSports.map(s => s.name.toLowerCase()));
        const defaultSports = defaults
          .filter(d => !existingNames.has(d.toLowerCase()))
          .map((d, i) => ({ _id: `default-${i}`, name: d }));
        setSports([...apiSports, ...defaultSports]);
      })
      .catch(() => {
        toast.error('Failed to load sports');
        // still show defaults if API fails
        setSports(defaults.map((d, i) => ({ _id: `default-${i}`, name: d })));
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  const onChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSportChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, sport: val }));
    if (val !== 'other') setCustomSport('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!formData.sport) {
      toast.error('Please select a sport');
      return;
    }

    const payload = { ...formData };
    if (formData.sport === 'other') {
      if (!customSport || customSport.trim() === '') {
        toast.error('Please type your sport name');
        return;
      }
      payload.sport = customSport.trim();
    }

    setIsLoading(true);
    try {
      await sessionService.createSession(payload, token);
      setIsLoading(false);
      toast.success('Session created!');
      navigate('/dashboard');
    } catch (err) {
      setIsLoading(false);
      toast.error('Failed to create session.');
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1>Create New Session</h1><p>Set up a new match for others to join</p></section>
      <section className='form'>
        <form onSubmit={onSubmit}>
          <div className='form-group'>
            <label htmlFor='sport'>Select Sport</label>
            <select name='sport' id='sport' value={formData.sport} onChange={onSportChange}>
              <option value='' disabled>--Please choose a sport--</option>
              {sports.map(s => (
                <option
                  key={s._id}
                  value={String(s._id).startsWith('default-') ? s.name : s._id}
                >
                  {s.name}
                </option>
              ))}
              <option value='other'>Other (type your sport)</option>
            </select>
            {formData.sport === 'other' && (
              <input
                type='text'
                name='customSport'
                id='customSport'
                placeholder='Enter sport name (e.g. Ultimate Frisbee)'
                value={customSport}
                onChange={(e) => setCustomSport(e.target.value)}
                required
                style={{ marginTop: '8px' }}
              />
            )}
          </div>

          <div className='form-group'>
            <label htmlFor='venue'>Venue / Location</label>
            <input type='text' name='venue' id='venue' value={formData.venue} onChange={onChange} required />
          </div>

          <div className='form-group'>
            <label htmlFor='date'>Date</label>
            <input type='date' name='date' id='date' value={formData.date} onChange={onChange} required />
          </div>

          <div className='form-group'>
            <label htmlFor='time'>Time</label>
            <input type='time' name='time' id='time' value={formData.time} onChange={onChange} required />
          </div>

          <div className='form-group'>
            <label htmlFor='neededPlayers'>Additional players you're looking for</label>
            <input type='number' name='neededPlayers' id='neededPlayers' value={formData.neededPlayers} onChange={onChange} min='0' />
          </div>

          <div className='form-group'>
            <button type='submit' className='btn btn-block'>Create Session</button>
          </div>
        </form>
      </section>
    </>
  );
}

export default CreateSession;