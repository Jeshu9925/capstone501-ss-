import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import sportService from '../services/sportService';
import Spinner from '../components/Spinner';

function AdminDashboard() {
  const [sports, setSports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token, name } = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    sportService.getSports(token)
      .then(setSports)
      .catch(err => toast.error('Could not fetch sports.'))
      .finally(() => setIsLoading(false));
  }, [token]);

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1>Admin Dashboard</h1><p>Welcome, {name}</p></section>
      <h2>Manage Sports</h2>
      <section>
        {sports.length > 0 ? (
          sports.map(sport => (
            <div key={sport._id} className='card'>
              <h3>{sport.name}</h3>
            </div>
          ))
        ) : (
          <p>No sports have been created yet. <Link to='/admin/create-sport'>Create one now</Link>.</p>
        )}
      </section>
    </>
  );
}

export default AdminDashboard;