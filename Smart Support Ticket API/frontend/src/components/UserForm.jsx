import { useState } from 'react';
import { createUser } from '../services/api';

export default function UserForm({ onUserCreated }) {
  const [form, setForm] = useState({ name: '', email: '', role: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.role) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    try {
      await createUser(form);
      setForm({ name: '', email: '', role: '' });
      onUserCreated();
    } catch (err) {
      const data = err.response?.data;
      if (data?.validationErrors) {
        setError(Object.values(data.validationErrors).join(', '));
      } else {
        setError(data?.message || 'Failed to create user.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mt-3">
      <div className="card-header"><h5 className="mb-0"><i className="bi bi-person-plus me-1"></i>Create New User</h5></div>
      <div className="card-body">
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Full Name <span className="text-danger">*</span></label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Jane Doe" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Email <span className="text-danger">*</span></label>
              <input className="form-control" name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. jane@example.com" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Role <span className="text-danger">*</span></label>
              <select className="form-select" name="role" value={form.role} onChange={handleChange}>
                <option value="">Select Role</option>
                <option value="DEVELOPER">Developer</option>
                <option value="QA">QA</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div className="col-md-1 d-flex align-items-end">
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-plus-lg"></i>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
