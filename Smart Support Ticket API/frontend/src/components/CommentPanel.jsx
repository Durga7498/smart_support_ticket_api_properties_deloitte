import { useEffect, useState } from 'react';
import { getComments, addComment } from '../services/api';

export default function CommentPanel({ ticketId, ticketTitle, users, onClose }) {
  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadComments(); }, [ticketId]);

  const loadComments = async () => {
    try {
      const res = await getComments(ticketId);
      setComments(res.data);
    } catch {
      setComments([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!message.trim() || !authorId) {
      setError('Message and author are required.');
      return;
    }
    setLoading(true);
    try {
      await addComment(ticketId, { message, authorId: Number(authorId) });
      setMessage('');
      setAuthorId('');
      loadComments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="card mt-3 border-info">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="bi bi-chat-dots me-1"></i>
          Comments for: <span className="text-primary">{ticketTitle}</span>
          <small className="text-muted ms-1">(#{ticketId})</small>
        </h5>
        <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
          <i className="bi bi-x-lg"></i> Close
        </button>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit} className="mb-3">
          <div className="row g-2">
            <div className="col-md-7">
              <textarea className="form-control form-control-sm" rows="2" placeholder="Write a comment..." value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <div className="col-md-3">
              <select className="form-select form-select-sm" value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
                <option value="">Select Author</option>
                {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-sm btn-primary" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm"></span> : <><i className="bi bi-send me-1"></i>Post</>}
              </button>
            </div>
          </div>
        </form>

        {comments.length === 0 ? (
          <p className="text-muted text-center mb-0">No comments yet. Be the first to add one!</p>
        ) : (
          <div className="comment-list">
            {comments.map((c) => (
              <div key={c.id} className="comment-item d-flex mb-3">
                <div className="comment-avatar me-3">
                  <div className="avatar-circle">
                    {c.author?.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong>{c.author?.name || 'Unknown'}</strong>
                    <small className="text-muted">{formatDate(c.createdAt)}</small>
                  </div>
                  <p className="mb-0 comment-message">{c.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
