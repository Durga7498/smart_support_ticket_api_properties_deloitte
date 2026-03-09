import { useState } from 'react';

export default function Navbar({ active, onNavigate }) {
  const [expanded, setExpanded] = useState(false);

  const go = (section) => {
    onNavigate(section);
    setExpanded(false);
  };

  const link = (section, icon, label) => (
    <li className="nav-item">
      <a
        className={`nav-link${active === section ? ' active' : ''}`}
        href="#"
        onClick={(e) => { e.preventDefault(); go(section); }}
      >
        <i className={`bi bi-${icon} me-1`}></i>{label}
      </a>
    </li>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#" onClick={(e) => { e.preventDefault(); go('dashboard'); }}>
          <i className="bi bi-bug me-1"></i>DevTrack
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${expanded ? ' show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {link('dashboard', 'speedometer2', 'Dashboard')}
            {link('users', 'people', 'Users')}
            {link('tickets', 'ticket-detailed', 'Tickets')}
          </ul>
        </div>
      </div>
    </nav>
  );
}
