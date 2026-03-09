import { useState } from 'react';
import { createTicket } from '../services/api';

export default function TicketForm({ users, onTicketCreated }) {
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: '', createdBy: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.description || !form.category || !form.priority || !form.createdBy) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    try {
      await createTicket({ ...form, createdBy: Number(form.createdBy) });
      setForm({ title: '', description: '', category: '', priority: '', createdBy: '' });
      onTicketCreated();
    } catch (err) {
      const data = err.response?.data;
      if (data?.validationErrors) {
        setError(Object.values(data.validationErrors).join(', '));
      } else {
        setError(data?.message || 'Failed to create ticket.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mt-3">
      <div className="card-header"><h5 className="mb-0"><i className="bi bi-plus-circle me-1"></i>Create New Ticket</h5></div>
      <div className="card-body">
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Title <span className="text-danger">*</span></label>
              <input className="form-control" name="title" value={form.title} onChange={handleChange} placeholder="Brief summary of the issue" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Category <span className="text-danger">*</span></label>
              <input className="form-control" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Bug, Feature" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Priority <span className="text-danger">*</span></label>
              <select className="form-select" name="priority" value={form.priority} onChange={handleChange}>
                <option value="">Select Priority</option>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div className="col-md-9">
              <label className="form-label">Description <span className="text-danger">*</span></label>
              <textarea className="form-control" name="description" rows="2" value={form.description} onChange={handleChange} placeholder="Detailed description (10–2000 characters)" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Created By <span className="text-danger">*</span></label>
              <select className="form-select" name="createdBy" value={form.createdBy} onChange={handleChange}>
                <option value="">Select User</option>
                {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
              <div className="mt-3 d-grid">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm"></span> : <><i className="bi bi-plus-lg me-1"></i>Create Ticket</>}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
