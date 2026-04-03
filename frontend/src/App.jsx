import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import DoctorList from './components/DoctorList';
import AppointmentList from './components/AppointmentList';
import BillList from './components/BillList';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link className="navbar-brand" to="/">Hospital Management System</Link>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/patients">Patients</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/doctors">Doctors</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/appointments">Appointments</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/bills">Billing</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <main className="container my-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<PatientList />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="/appointments" element={<AppointmentList />} />
            <Route path="/bills" element={<BillList />} />
          </Routes>
        </main>
        
        <footer className="bg-light text-center py-3 mt-auto">
          <p className="mb-0">© 2026 Hospital Management System</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
