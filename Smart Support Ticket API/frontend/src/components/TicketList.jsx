import { useEffect, useState, useRef } from 'react';
import { getTickets, filterTickets, updateStatus, updatePriority, assignTicket } from '../services/api';
import CommentPanel from './CommentPanel';

const priorityBadge = (p) => {
  const cls = { HIGH: 'danger', MEDIUM: 'warning text-dark', LOW: 'success' }[p] || 'secondary';
  return <span className={`badge bg-${cls}`}>{p}</span>;
};

const statusBadge = (s) => {
  const cls = { OPEN: 'primary', IN_PROGRESS: 'warning text-dark', RESOLVED: 'success', CLOSED: 'secondary' }[s] || 'secondary';
  return <span className={`badge bg-${cls}`}>{s?.replace('_', ' ')}</span>;
};

export default function TicketList({ users, refreshKey }) {
  const [tickets, setTickets] = useState([]);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [alert, setAlert] = useState({ type: '', msg: '' });
  const [commentTicketId, setCommentTicketId] = useState(null);

  // Modal state
  const [modalType, setModalType] = useState(null); // 'status' | 'priority' | 'assign'
  const [modalTicket, setModalTicket] = useState(null);
  const [modalValue, setModalValue] = useState('');
  const modalRef = useRef(null);

  useEffect(() => { loadTickets(); }, [refreshKey]);

  const loadTickets = async () => {
    try {
      const res = filterStatus || filterPriority
        ? await filterTickets(filterStatus, filterPriority)
        : await getTickets();
      setTickets(res.data);
    } catch {
      flash('danger', 'Failed to load tickets.');
    }
  };

  const flash = (type, msg) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert({ type: '', msg: '' }), 3000);
  };

  const handleFilter = (e) => {
    e.preventDefault();
    loadTickets();
  };

  const clearFilters = () => {
    setFilterStatus('');
    setFilterPriority('');
    setTimeout(loadTickets, 0);
  };

  // ── Modal helpers ──────────────────────────────────────
  const openModal = (type, ticket) => {
    setModalType(type);
    setModalTicket(ticket);
    if (type === 'status') setModalValue(ticket.status);
    else if (type === 'priority') setModalValue(ticket.priority);
    else setModalValue('');
    setTimeout(() => {
      const el = modalRef.current;
      if (el) {
        const bsModal = new window.bootstrap.Modal(el);
        bsModal.show();
      }
    }, 0);
  };

  const closeModal = () => {
    const el = modalRef.current;
    if (el) {
      const bsModal = window.bootstrap.Modal.getInstance(el);
      if (bsModal) bsModal.hide();
    }
    setModalType(null);
    setModalTicket(null);
  };

  const submitModal = async () => {
    if (!modalTicket || !modalValue) return;
    try {
      if (modalType === 'status') {
        await updateStatus(modalTicket.id, modalValue);
        flash('success', `Status updated to ${modalValue}.`);
      } else if (modalType === 'priority') {
        await updatePriority(modalTicket.id, modalValue);
        flash('success', `Priority updated to ${modalValue}.`);
      } else if (modalType === 'assign') {
        await assignTicket(modalTicket.id, Number(modalValue));
        flash('success', 'Ticket assigned successfully.');
      }
      closeModal();
      loadTickets();
    } catch (err) {
      flash('danger', err.response?.data?.message || 'Operation failed.');
    }
  };

  // ── Modal title & body ─────────────────────────────────
  const modalTitle = { status: 'Update Status', priority: 'Update Priority', assign: 'Assign Ticket' }[modalType] || '';

  const modalBody = () => {
    if (modalType === 'status') {
      return (
        <select className="form-select" value={modalValue} onChange={(e) => setModalValue(e.target.value)}>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
      );
    }
    if (modalType === 'priority') {
      return (
        <select className="form-select" value={modalValue} onChange={(e) => setModalValue(e.target.value)}>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      );
    }
    if (modalType === 'assign') {
      return (
        <select className="form-select" value={modalValue} onChange={(e) => setModalValue(e.target.value)}>
          <option value="">Select User</option>
          {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
      );
    }
    return null;
  };

  const btnColor = { status: 'btn-primary', priority: 'btn-warning', assign: 'btn-success' }[modalType] || 'btn-primary';

  return (
    <>
      {alert.msg && <div className={`alert alert-${alert.type} py-2 mt-2`}>{alert.msg}</div>}

      {/* Filter bar */}
      <div className="card mt-3">
        <div className="card-body py-2">
          <form className="row g-2 align-items-end" onSubmit={handleFilter}>
            <div className="col-auto">
              <label className="form-label mb-0 small fw-bold">Status</label>
              <select className="form-select form-select-sm" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="">All</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div className="col-auto">
              <label className="form-label mb-0 small fw-bold">Priority</label>
              <select className="form-select form-select-sm" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
                <option value="">All</option>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
            <div className="col-auto">
              <button type="submit" className="btn btn-sm btn-primary"><i className="bi bi-funnel me-1"></i>Filter</button>
            </div>
            <div className="col-auto">
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={clearFilters}><i className="bi bi-x-lg me-1"></i>Clear</button>
            </div>
            <div className="col-auto ms-auto">
              <span className="badge bg-secondary">{tickets.length} ticket{tickets.length !== 1 ? 's' : ''}</span>
            </div>
          </form>
        </div>
      </div>

      {/* Tickets table */}
      <div className="card mt-2">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>ID</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th>
                  <th>Created By</th><th>Assigned To</th><th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tickets.length === 0 ? (
                  <tr><td colSpan="8" className="text-center text-muted py-4">No tickets found</td></tr>
                ) : tickets.map((t) => (
                  <tr key={t.id}>
                    <td>{t.id}</td>
                    <td className="fw-semibold">{t.title}</td>
                    <td>{t.category}</td>
                    <td>{priorityBadge(t.priority)}</td>
                    <td>{statusBadge(t.status)}</td>
                    <td>{t.createdBy?.name || '—'}</td>
                    <td>{t.assignedTo?.name || <span className="text-muted fst-italic">Unassigned</span>}</td>
                    <td className="text-center text-nowrap">
                      <button className="btn btn-outline-primary btn-sm me-1" title="Update Status" disabled={t.status === 'CLOSED'} onClick={() => openModal('status', t)}>
                        <i className="bi bi-arrow-repeat"></i>
                      </button>
                      <button className="btn btn-outline-warning btn-sm me-1" title="Update Priority" disabled={t.status === 'CLOSED'} onClick={() => openModal('priority', t)}>
                        <i className="bi bi-flag"></i>
                      </button>
                      <button className="btn btn-outline-success btn-sm me-1" title="Assign" disabled={t.status === 'CLOSED'} onClick={() => openModal('assign', t)}>
                        <i className="bi bi-person-check"></i>
                      </button>
                      <button className="btn btn-outline-info btn-sm" title="Comments" onClick={() => setCommentTicketId(commentTicketId === t.id ? null : t.id)}>
                        <i className="bi bi-chat-dots"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Comment panel */}
      {commentTicketId && (
        <CommentPanel
          ticketId={commentTicketId}
          ticketTitle={tickets.find((t) => t.id === commentTicketId)?.title}
          users={users}
          onClose={() => setCommentTicketId(null)}
        />
      )}

      {/* Shared modal */}
      <div className="modal fade" ref={modalRef} tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-sm modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{modalTitle}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">{modalBody()}</div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary btn-sm" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className={`btn btn-sm ${btnColor}`} onClick={submitModal}>Save</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
