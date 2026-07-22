import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const emptyForm = {
  investmentName: '',
  investmentType: '',
  investedAmount: '',
  currentValue: '',
  purchaseDate: '',
};

export default function Investments() {
  const [investments, setInvestments] = useState([]);
  const [summary, setSummary] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const [invRes, summaryRes] = await Promise.all([
        api.get('/investments'),
        api.get('/portfolio/summary'),
      ]);
      setInvestments(invRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      setError('Failed to load data');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      ...form,
      investedAmount: Number(form.investedAmount),
      currentValue: Number(form.currentValue),
    };
    try {
      if (editingId) {
        await api.put(`/investments/${editingId}`, payload);
      } else {
        await api.post('/investments', payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  };

  const handleEdit = (inv) => {
    setEditingId(inv.id);
    setForm({
      investmentName: inv.investmentName,
      investmentType: inv.investmentType,
      investedAmount: inv.investedAmount,
      currentValue: inv.currentValue,
      purchaseDate: inv.purchaseDate?.slice(0, 10) || '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this investment?')) return;
    await api.delete(`/investments/${id}`);
    loadData();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container">
      <h2>Portfolio Summary</h2>
      {summary && (
        <div className="summary">
          <div className="card">Invested<br /><b>{summary.totalInvested}</b></div>
          <div className="card">Current Value<br /><b>{summary.currentValue}</b></div>
          <div className="card">Profit<br /><b>{summary.profit}</b></div>
          <div className="card">Profit %<br /><b>{summary.profitPercentage}%</b></div>
        </div>
      )}

      <h2>{editingId ? 'Edit Investment' : 'Add Investment'}</h2>
      {error && <p className="error">{error}</p>}
      <form className="inline" onSubmit={handleSubmit}>
        <input name="investmentName" placeholder="Investment Name" value={form.investmentName} onChange={handleChange} required />
        <input name="investmentType" placeholder="Investment Type" value={form.investmentType} onChange={handleChange} required />
        <input name="investedAmount" type="number" placeholder="Invested Amount" value={form.investedAmount} onChange={handleChange} required />
        <input name="currentValue" type="number" placeholder="Current Value" value={form.currentValue} onChange={handleChange} required />
        <input name="purchaseDate" type="date" value={form.purchaseDate} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}
      </form>

      <h2>Investments</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Type</th><th>Invested</th><th>Current</th><th>Purchase Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {investments.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.investmentName}</td>
              <td>{inv.investmentType}</td>
              <td>{inv.investedAmount}</td>
              <td>{inv.currentValue}</td>
              <td>{inv.purchaseDate?.slice(0, 10)}</td>
              <td>
                <button onClick={() => handleEdit(inv)}>Edit</button>
                <button onClick={() => handleDelete(inv.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
