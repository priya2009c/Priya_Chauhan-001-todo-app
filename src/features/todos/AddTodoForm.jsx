import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addTodo } from './todosSlice';

export default function AddTodoForm(){
  const [name, setName] = useState('');
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    dispatch(addTodo(trimmed));
    setName('');
  };

  return (
    <Form onSubmit={onSubmit}>
      <InputGroup>
        <Form.Control
          placeholder="Enter Tasks"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Button type="submit" variant="primary">Add</Button>
      </InputGroup>
    </Form>
  );
}
