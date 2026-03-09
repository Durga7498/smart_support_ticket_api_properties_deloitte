import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import DashboardCards from './components/DashboardCards';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import { getUsers } from './services/api';

export default function App() {
  const [section, setSection] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [ticketRefreshKey, setTicketRefreshKey] = useState(0);

  const loadUsers = useCallback(async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch {
      /* handled silently; users list will be empty */
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleUserCreated = () => loadUsers();
  const handleTicketCreated = () => setTicketRefreshKey((k) => k + 1);

  return (
    <>
      <Navbar active={section} onNavigate={setSection} />

      <div id="alertContainer" className="container mt-3"></div>

      {section === 'dashboard' && (
        <DashboardCards onNavigate={setSection} />
      )}

      {section === 'users' && (
        <section className="container mt-4">
          <h3 className="section-title">
            <i className="bi bi-people me-2"></i>User Management
          </h3>
          <UserForm onUserCreated={handleUserCreated} />
          <UserList users={users} />
        </section>
      )}

      {section === 'tickets' && (
        <section className="container mt-4">
          <h3 className="section-title">
            <i className="bi bi-ticket-detailed me-2"></i>Ticket Management
          </h3>
          <TicketForm users={users} onTicketCreated={handleTicketCreated} />
          <TicketList users={users} refreshKey={ticketRefreshKey} />
        </section>
      )}

      <footer className="text-center text-muted py-4 mt-5 border-top">
        <small>DevTrack &copy; 2026 &mdash; Built with Spring Boot &amp; React</small>
      </footer>
    </>
  );
}
