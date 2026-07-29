import { Link } from 'react-router-dom';
import { FaUserPlus, FaSignInAlt } from 'react-icons/fa';

function Home() {
  return (
    <div className='heading'>
      <h1>Welcome to the Sports Scheduler</h1>
      <p>Organize and join sports matches with ease.</p>
      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
        <Link to='/register' className='btn'>
          <FaUserPlus /> Get Started
        </Link>
        <Link to='/login' className='btn'>
          <FaSignInAlt /> Login
        </Link>
      </div>
    </div>
  );
}

export default Home;