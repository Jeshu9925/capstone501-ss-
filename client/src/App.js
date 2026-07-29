import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PlayerDashboard from './pages/PlayerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateSport from './pages/CreateSport';
import CreateSession from './pages/CreateSession';
import MySessions from './pages/MySessions';
import SessionDetails from './pages/SessionDetails';
import AdminReports from './pages/AdminReports';

function App() {
  return (
    <>
      <Router>
        <div className='container'>
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            
            <Route element={<PrivateRoute />}>
              <Route path='/dashboard' element={<PlayerDashboard />} />
              <Route path='/create-session' element={<CreateSession />} />
              <Route path='/my-sessions' element={<MySessions />} />
              <Route path='/session/:sessionId' element={<SessionDetails />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path='/admin/dashboard' element={<AdminDashboard />} />
              <Route path='/admin/create-sport' element={<CreateSport />} />
              <Route path='/admin/reports' element={<AdminReports />} />
            </Route>
          </Routes>
        </div>
      </Router>
      <ToastContainer />
    </>
  );
}

export default App;