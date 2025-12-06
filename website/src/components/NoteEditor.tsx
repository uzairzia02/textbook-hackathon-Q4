import React, { useState } from 'react';

const NoteEditor = ({ chapterId, existingNote, onSave, onDelete }) => {
  const [noteContent, setNoteContent] = useState(existingNote?.text || '');

  const handleSave = () => {
    onSave(chapterId, noteContent);
  };

  const handleDelete = () => {
    onDelete(chapterId, existingNote?.id); // Assuming notes have an ID
  };

  return (
    <div style={{ border: '1px solid #eee', padding: '10px', margin: '10px 0' }}>
      <h4>Notes for Chapter {chapterId}</h4>
      <textarea
        value={noteContent}
        onChange={(e) => setNoteContent(e.target.value)}
        placeholder="Write your notes here..."
        rows={5}
        style={{ width: '100%' }}
      />
      <button onClick={handleSave}>Save Note</button>
      {existingNote && <button onClick={handleDelete} style={{ marginLeft: '10px' }}>Delete Note</button>}
    </div>
  );
};

export default NoteEditor;
