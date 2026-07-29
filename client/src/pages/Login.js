import { useState } from 'react';
import { FaSignInAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import Spinner from '../components/Spinner';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { email, password } = formData;
  const navigate = useNavigate();

  const onChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = await authService.login({ email, password });
      setIsLoading(false);
      toast.success('Logged in successfully!');
      if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/dashboard');
    } catch (error) {
      setIsLoading(false);
      toast.error(error.response?.data?.message || 'Failed to login');
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className='heading'><h1><FaSignInAlt /> Login</h1><p>Login and start scheduling</p></section>
      <section className='form'>
        <form onSubmit={onSubmit}>
          <div className='form-group'><input type='email' id='email' name='email' value={email} onChange={onChange} placeholder='Enter your email' required /></div>
          <div className='form-group'><input type='password' id='password' name='password' value={password} onChange={onChange} placeholder='Enter password' required /></div>
          <div className='form-group'><button type='submit' className='btn btn-block'>Submit</button></div>
        </form>
      </section>
    </>
  );
}

export default Login;