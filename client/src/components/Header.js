import { FaSignInAlt, FaSignOutAlt, FaUser, FaTachometerAlt, FaPlus, FaList, FaChartBar } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const onLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className='header'>
      <div className='logo'>
        <Link to={user ? (user.role === 'admin' ? '/admin/dashboard' : '/dashboard') : '/'}>
          SportsScheduler
        </Link>
      </div>
      <ul>
        {user ? (
          <>
            {user.role === 'admin' ? (
              <>
                <li><Link to='/admin/dashboard'><FaTachometerAlt /> Dashboard</Link></li>
                <li><Link to='/admin/create-sport'><FaPlus /> New Sport</Link></li>
                <li><Link to='/admin/reports'><FaChartBar /> Reports</Link></li>
              </>
            ) : (
              <>
                <li><Link to='/dashboard'><FaTachometerAlt /> Dashboard</Link></li>
                <li><Link to='/create-session'><FaPlus /> Create Session</Link></li>
                <li><Link to='/my-sessions'><FaList /> My Sessions</Link></li>
              </>
            )}
            <li>
              <button className='btn' onClick={onLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to='/login'><FaSignInAlt /> Login</Link></li>
            <li><Link to='/register'><FaUser /> Register</Link></li>
          </>
        )}
      </ul>
    </header>
  );
}

export default Header;