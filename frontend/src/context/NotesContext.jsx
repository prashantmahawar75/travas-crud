import { createContext, useState, useContext, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../services/api';
import { encrypt, decrypt } from '../utils/encryption';
import { useAuth } from './AuthContext';

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await getNotes();
      const decrypted = res.data.map((note) => ({
        ...note,
        content: decrypt(note.content)
      }));
      setNotes(decrypted);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (noteData) => {
    const encrypted = { ...noteData, content: encrypt(noteData.content) };
    const res = await createNote(encrypted);
    const newNote = { ...res.data, content: noteData.content };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  };

  const editNote = async (id, noteData) => {
    const encrypted = { ...noteData, content: encrypt(noteData.content) };
    const res = await updateNote(id, encrypted);
    const updated = { ...res.data, content: noteData.content };
    setNotes((prev) => prev.map((n) => (n._id === id ? updated : n)));
    return updated;
  };

  const removeNote = async (id) => {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n._id !== id));
  };

  return (
    <NotesContext.Provider value={{
      notes, loading,
      addNote, editNote, removeNote, fetchNotes
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);