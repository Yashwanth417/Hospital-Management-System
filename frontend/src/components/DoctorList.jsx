import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/doctors';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({ name: '', specialization: '', contact: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(API_URL);
      setDoctors(res.data);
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
      setFormData({ name: '', specialization: '', contact: '' });
      setEditingId(null);
      fetchDoctors();
    } catch (err) { console.error(err); }
  };

  const editDoctor = (doctor) => {
    setFormData(doctor);
    setEditingId(doctor.id);
  };

  const deleteDoctor = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchDoctors();
    } catch (err) { console.error(err); }
  };

  const [filterSpec, setFilterSpec] = useState("");

  const filteredDoctors = filterSpec 
    ? doctors.filter(d => d.specialization.toLowerCase().includes(filterSpec.toLowerCase()))
    : doctors;

  // Get unique specializations for the dropdown
  const uniqueSpecializations = [...new Set(doctors.map(d => d.specialization))];

  return (
    <div>
      <h2>Manage Doctors</h2>
      
      <div className="mb-3">
        <select 
          className="form-select w-auto" 
          value={filterSpec} 
          onChange={(e) => setFilterSpec(e.target.value)}
        >
          <option value="">All Specializations</option>
          {uniqueSpecializations.map((spec, idx) => (
            <option key={idx} value={spec}>{spec}</option>
          ))}
        </select>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 bg-light p-3 border rounded">
        <div className="row g-3">
          <div className="col-md-3">
            <input name="name" value={formData.name} onChange={handleInputChange} className="form-control" placeholder="Name" required />
          </div>
          <div className="col-md-4">
            <input name="specialization" value={formData.specialization} onChange={handleInputChange} className="form-control" placeholder="Specialization" required />
          </div>
          <div className="col-md-3">
            <input name="contact" value={formData.contact} onChange={handleInputChange} className="form-control" placeholder="Contact" required />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">{editingId ? 'Update' : 'Add'}</button>
          </div>
        </div>
      </form>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Name</th><th>Specialization</th><th>Contact</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredDoctors.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td><td>{d.name}</td><td>{d.specialization}</td><td>{d.contact}</td>
              <td>
                <button onClick={() => editDoctor(d)} className="btn btn-sm btn-warning me-2">Edit</button>
                <button onClick={() => deleteDoctor(d.id)} className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          ))}
          {filteredDoctors.length === 0 && <tr><td colSpan="5" className="text-center">No doctors found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorList;
