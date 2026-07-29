import { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import Spinner from '../components/Spinner';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', password2: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { name, email, password, password2 } = formData;
  const navigate = useNavigate();

  const onChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== password2) {
      toast.error('Passwords do not match');
      return;
    }
    setIsLoading(true);
    try {
      await authService.register({ name, email, password });
      setIsLoading(false);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      setIsLoading(false);
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1><FaUser /> Register</h1><p>Please create an account</p></section>
      <section className='form'>
        <form onSubmit={onSubmit}>
          <div className='form-group'><input type='text' id='name' name='name' value={name} onChange={onChange} placeholder='Enter your name' required /></div>
          <div className='form-group'><input type='email' id='email' name='email' value={email} onChange={onChange} placeholder='Enter your email' required /></div>
          <div className='form-group'><input type='password' id='password' name='password' value={password} onChange={onChange} placeholder='Enter password' required /></div>
          <div className='form-group'><input type='password' id='password2' name='password2' value={password2} onChange={onChange} placeholder='Confirm password' required /></div>
          <div className='form-group'><button type='submit' className='btn btn-block'>Submit</button></div>
        </form>
      </section>
    </>
  );
}

export default Register;