import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import sportService from '../services/sportService';
import Spinner from '../components/Spinner';

function CreateSport() {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { token } = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    sportService.createSport({ name }, token)
      .then(() => {
        setIsLoading(false);
        toast.success('Sport created successfully!');
        navigate('/admin/dashboard');
      })
      .catch(err => {
        setIsLoading(false);
        toast.error('Failed to create sport.');
      });
  };

  if (isLoading) return <Spinner />;
  
  return (
    <>
      <section className='heading'><h1>Create New Sport</h1><p>Add a new sport available for sessions</p></section>
      <section className='form'>
        <form onSubmit={onSubmit}>
          <div className='form-group'>
            <label htmlFor='name'>Sport Name</label>
            <input type='text' id='name' value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className='form-group'><button type='submit' className='btn btn-block'>Create Sport</button></div>
        </form>
      </section>
    </>
  );
}

export default CreateSport;