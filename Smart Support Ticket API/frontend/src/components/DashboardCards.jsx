import { useEffect, useState } from 'react';
import { getUsers, getTickets } from '../services/api';

export default function DashboardCards({ onNavigate }) {
  const [stats, setStats] = useState({ users: 0, tickets: 0, open: 0, resolved: 0 });
  const [recentTickets, setRecentTickets] = useState([]);

  useEffect(() => { loadStats(); }, []);

  const loadStats = async () => {
    try {
      const [usersRes, ticketsRes] = await Promise.all([getUsers(), getTickets()]);
      const tickets = ticketsRes.data;
      setStats({
        users: usersRes.data.length,
        tickets: tickets.length,
        open: tickets.filter((t) => t.status === 'OPEN').length,
        resolved: tickets.filter((t) => t.status === 'RESOLVED').length,
      });
      setRecentTickets(tickets.slice(-5).reverse());
    } catch {
      /* stats are non-critical; silently fail */
    }
  };

  const priorityBadge = (p) => {
    const cls = { HIGH: 'danger', MEDIUM: 'warning text-dark', LOW: 'success' }[p] || 'secondary';
    return <span className={`badge bg-${cls}`}>{p}</span>;
  };

  const statusBadge = (s) => {
    const cls = { OPEN: 'primary', IN_PROGRESS: 'warning text-dark', RESOLVED: 'success', CLOSED: 'secondary' }[s] || 'secondary';
    return <span className={`badge bg-${cls}`}>{s?.replace('_', ' ')}</span>;
  };

  const card = (icon, value, label, cls) => (
    <div className="col-md-3 col-sm-6">
      <div className={`card stat-card ${cls}`}>
        <div className="card-body text-center">
          <i className={`bi bi-${icon} stat-icon`}></i>
          <h2 className="stat-number">{value}</h2>
          <p className="stat-label mb-0">{label}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="container mt-4">
      <h3 className="section-title"><i className="bi bi-speedometer2 me-2"></i>Dashboard Overview</h3>
      <div className="row g-4 mt-1">
        {card('people-fill', stats.users, 'Total Users', 'stat-users')}
        {card('ticket-detailed-fill', stats.tickets, 'Total Tickets', 'stat-tickets')}
        {card('exclamation-circle-fill', stats.open, 'Open Tickets', 'stat-open')}
        {card('check-circle-fill', stats.resolved, 'Resolved Tickets', 'stat-resolved')}
      </div>

      <div className="card mt-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0"><i className="bi bi-clock-history me-1"></i>Recent Tickets</h5>
          <button className="btn btn-sm btn-outline-primary" onClick={() => onNavigate('tickets')}>View All</button>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr><th>ID</th><th>Title</th><th>Priority</th><th>Status</th><th>Created By</th></tr>
              </thead>
              <tbody>
                {recentTickets.length === 0 ? (
                  <tr><td colSpan="5" className="text-center text-muted py-3">No tickets yet</td></tr>
                ) : recentTickets.map((t) => (
                  <tr key={t.id}>
                    <td>{t.id}</td>
                    <td>{t.title}</td>
                    <td>{priorityBadge(t.priority)}</td>
                    <td>{statusBadge(t.status)}</td>
                    <td>{t.createdBy?.name || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
