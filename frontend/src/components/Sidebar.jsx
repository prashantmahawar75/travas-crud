import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { notes } = useNotes();
  const { logout } = useAuth();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>Travas -Notes</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <nav className="sidebar-nav">
        <button className="active">
          All notes
          <span className="count">{notes.length}</span>
        </button>
      </nav>
    </div>
  );
}