import { useNotes } from '../context/NotesContext';

const stripHtml = (html) => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

export default function NoteCard({ note, onClick }) {
  const { removeNote } = useNotes();

  return (
    <div className="note-card" onClick={onClick}>
      <div className="note-card-header">
        <h3>{note.title || 'Untitled note'}</h3>
        <div className="note-card-actions" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => removeNote(note._id)} title="Delete">✕</button>
        </div>
      </div>
      <p className="note-preview">{stripHtml(note.content)?.slice(0, 150)}</p>
    </div>
  );
}