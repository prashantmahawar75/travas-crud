import { useState } from 'react';
import { useNotes } from '../context/NotesContext';
import Sidebar from '../components/Sidebar';
import NoteCard from '../components/NoteCard';
import NoteEditor from '../components/NoteEditor';

export default function Dashboard() {
  const { notes, loading } = useNotes();
  const [selectedNote, setSelectedNote] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [search, setSearch] = useState('');

  const getFilteredNotes = () => {
    let filtered = notes;
    if (search) {
      filtered = filtered.filter(n =>
        n.title?.toLowerCase().includes(search.toLowerCase()) ||
        n.content?.toLowerCase().includes(search.toLowerCase())
      );
    }
    return filtered;
  };

  const handleNoteClick = (note) => {
    setSelectedNote(note);
    setShowEditor(true);
  };

  const handleNewNote = () => {
    setSelectedNote(null);
    setShowEditor(true);
  };

  const handleCloseEditor = () => {
    setShowEditor(false);
    setSelectedNote(null);
  };

  const filteredNotes = getFilteredNotes();

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <div className="main-header">
          <div className="header-left">
            <h2>All notes</h2>
            <span className="note-count">{filteredNotes.length}</span>
          </div>
          <div className="header-right">
            <input
              className="search-input"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="new-note-btn" onClick={handleNewNote}>+</button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading notes...</div>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">
            <p>No notes here yet.</p>
            <button onClick={handleNewNote}>Create your first note</button>
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onClick={() => handleNoteClick(note)}
              />
            ))}
          </div>
        )}
      </div>

      {showEditor && (
        <NoteEditor
          note={selectedNote}
          onClose={handleCloseEditor}
        />
      )}

      <button className="fab" onClick={handleNewNote}>+</button>
    </div>
  );
}