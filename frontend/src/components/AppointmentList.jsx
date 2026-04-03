import React, { useState, useEffect } from 'react';
import axios from 'axios';

const APPOINTMENTS_URL = 'http://localhost:8080/api/appointments';
const PATIENTS_URL = 'http://localhost:8080/api/patients';
const DOCTORS_URL = 'http://localhost:8080/api/doctors';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({ patient: { id: '' }, doctor: { id: '' }, date: '', status: 'Scheduled' });

  useEffect(() => {
    fetchAppointments();
    fetchPatientsAndDoctors();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(APPOINTMENTS_URL);
      setAppointments(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchPatientsAndDoctors = async () => {
    try {
      const pRes = await axios.get(PATIENTS_URL);
      const dRes = await axios.get(DOCTORS_URL);
      setPatients(pRes.data);
      setDoctors(dRes.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(APPOINTMENTS_URL, formData);
      fetchAppointments();
      setFormData({ patient: { id: '' }, doctor: { id: '' }, date: '', status: 'Scheduled' });
    } catch (err) { console.error(err); }
  };

  const cancelAppointment = async (id, appt) => {
    try {
      await axios.put(`${APPOINTMENTS_URL}/${id}`, { ...appt, status: 'Cancelled' });
      fetchAppointments();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h2>Manage Appointments</h2>
      <form onSubmit={handleSubmit} className="mb-4 bg-light p-3 border rounded">
        <div className="row g-3">
          <div className="col-md-3">
            <select className="form-select" value={formData.patient.id} onChange={e => setFormData({...formData, patient: { id: e.target.value }})} required>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <select className="form-select" value={formData.doctor.id} onChange={e => setFormData({...formData, doctor: { id: e.target.value }})} required>
              <option value="">Select Doctor</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="form-control" required />
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-primary w-100">Book Appointment</button>
          </div>
        </div>
      </form>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td><td>{a.patient?.name}</td><td>{a.doctor?.name}</td><td>{a.date}</td>
              <td><span className={`badge bg-${a.status === 'Cancelled' ? 'danger' : 'success'}`}>{a.status}</span></td>
              <td>
                {a.status !== 'Cancelled' && (
                  <button onClick={() => cancelAppointment(a.id, a)} className="btn btn-sm btn-danger">Cancel</button>
                )}
              </td>
            </tr>
          ))}
          {appointments.length === 0 && <tr><td colSpan="6" className="text-center">No appointments found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentList;
