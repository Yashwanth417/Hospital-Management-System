import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/patients';

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({ name: '', age: '', gender: '', contact: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get(API_URL);
      setPatients(res.data);
    } catch (err) { console.error(err); }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ name: '', age: '', gender: '', contact: '' });
      setEditingId(null);
      fetchPatients();
    } catch (err) { console.error(err); }
  };

  const editPatient = (patient) => {
    setFormData(patient);
    setEditingId(patient.id);
  };

  const deletePatient = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchPatients();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h2>Manage Patients</h2>
      <form onSubmit={handleSubmit} className="mb-4 bg-light p-3 border rounded">
        <div className="row g-3">
          <div className="col-md-3">
            <input name="name" value={formData.name} onChange={handleInputChange} className="form-control" placeholder="Name" required />
          </div>
          <div className="col-md-2">
            <input name="age" type="number" value={formData.age} onChange={handleInputChange} className="form-control" placeholder="Age" required />
          </div>
          <div className="col-md-3">
            <input name="gender" value={formData.gender} onChange={handleInputChange} className="form-control" placeholder="Gender" required />
          </div>
          <div className="col-md-3">
            <input name="contact" value={formData.contact} onChange={handleInputChange} className="form-control" placeholder="Contact" required />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-primary w-100">{editingId ? 'Update' : 'Add'}</button>
          </div>
        </div>
      </form>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Contact</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.name}</td><td>{p.age}</td><td>{p.gender}</td><td>{p.contact}</td>
              <td>
                <button onClick={() => editPatient(p)} className="btn btn-sm btn-warning me-2">Edit</button>
                <button onClick={() => deletePatient(p.id)} className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          ))}
          {patients.length === 0 && <tr><td colSpan="6" className="text-center">No patients found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;
