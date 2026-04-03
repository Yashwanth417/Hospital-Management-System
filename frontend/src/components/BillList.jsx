import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BILLS_URL = 'http://localhost:8080/api/bills';
const PATIENTS_URL = 'http://localhost:8080/api/patients';

const BillList = () => {
  const [bills, setBills] = useState([]);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({ patient: { id: '' }, amount: '', status: 'Unpaid' });

  useEffect(() => {
    fetchBills();
    fetchPatients();
  }, []);

  const fetchBills = async () => {
    try {
      const res = await axios.get(BILLS_URL);
      setBills(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchPatients = async () => {
    try {
      const pRes = await axios.get(PATIENTS_URL);
      setPatients(pRes.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(BILLS_URL, formData);
      fetchBills();
      setFormData({ patient: { id: '' }, amount: '', status: 'Unpaid' });
    } catch (err) { console.error(err); }
  };

  const markPaid = async (id, bill) => {
    try {
      await axios.put(`${BILLS_URL}/${id}`, { ...bill, status: 'Paid' });
      fetchBills();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h2>Manage Billing</h2>
      <form onSubmit={handleSubmit} className="mb-4 bg-light p-3 border rounded">
        <div className="row g-3">
          <div className="col-md-4">
            <select className="form-select" value={formData.patient.id} onChange={e => setFormData({...formData, patient: { id: e.target.value }})} required>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="form-control" placeholder="Amount ($)" required />
          </div>
          <div className="col-md-3">
            <select className="form-select" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} required>
              <option value="Unpaid">Unpaid</option>
              <option value="Paid">Paid</option>
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Generate Bill</button>
          </div>
        </div>
      </form>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Patient</th><th>Amount ($)</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bills.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td><td>{b.patient?.name}</td><td>{b.amount}</td>
              <td><span className={`badge bg-${b.status === 'Paid' ? 'success' : 'danger'}`}>{b.status}</span></td>
              <td>
                {b.status !== 'Paid' && (
                  <button onClick={() => markPaid(b.id, b)} className="btn btn-sm btn-success">Mark as Paid</button>
                )}
              </td>
            </tr>
          ))}
          {bills.length === 0 && <tr><td colSpan="5" className="text-center">No bills found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default BillList;
