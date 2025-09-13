import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

export default function EditTodoModal({ show, onHide, todo, onSave }){
  const [name, setName] = useState('');

  useEffect(() => {
    if (todo) setName(todo.name);
  }, [todo]);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton><Modal.Title>Edit Todo</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form.Control value={name} onChange={e => setName(e.target.value)} />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancel</Button>
        <Button variant="primary" onClick={handleSave}>Save</Button>
      </Modal.Footer>
    </Modal>
  );
}
