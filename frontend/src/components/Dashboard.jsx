import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-primary h-100">
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <h5 className="card-title">Patients</h5>
              <Link to="/patients" className="btn btn-light mt-2">Manage Patients</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-success h-100">
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <h5 className="card-title">Doctors</h5>
              <Link to="/doctors" className="btn btn-light mt-2">Manage Doctors</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-warning h-100">
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <h5 className="card-title">Appointments</h5>
              <Link to="/appointments" className="btn btn-light mt-2">Manage Appointments</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card text-white bg-danger h-100">
            <div className="card-body d-flex flex-column justify-content-center align-items-center">
              <h5 className="card-title">Billing</h5>
              <Link to="/bills" className="btn btn-light mt-2">Manage Bills</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
