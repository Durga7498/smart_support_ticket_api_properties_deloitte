const roleBadge = (role) => {
  const cls = { DEVELOPER: 'primary', QA: 'info text-dark', MANAGER: 'warning text-dark', ADMIN: 'danger' }[role] || 'secondary';
  return <span className={`badge bg-${cls}`}>{role}</span>;
};

export default function UserList({ users }) {
  return (
    <div className="card mt-3">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0"><i className="bi bi-list-ul me-1"></i>All Users</h5>
        <span className="badge bg-secondary">{users.length}</span>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-striped table-hover mb-0">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="4" className="text-center text-muted py-3">No users found</td></tr>
              ) : users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{roleBadge(u.role)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
