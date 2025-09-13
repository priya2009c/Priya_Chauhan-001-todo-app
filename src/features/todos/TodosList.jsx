import React from 'react';
import { useSelector } from 'react-redux';
import { ListGroup } from 'react-bootstrap';
import TodoItem from './TodoItem';

export default function TodosList(){
  const todos = useSelector(state => state.todos.todos);


  if (!todos || todos.length === 0) {
    return <div className="text-muted">No todos yet — add one above.</div>;
  }

  return (
    <ListGroup>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ListGroup>
  );
}
