import React, { useState } from 'react';
import { ListGroup, Button, Form, Badge } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toggleTodo, removeTodo, updateTodoName } from './todosSlice';
import EditTodoModal from './EditTodoModal';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [showEdit, setShowEdit] = useState(false);

  return (
    <>
      <ListGroup.Item
        className={`d-flex align-items-center justify-content-between todo-item ${
          todo.completed ? 'todo-completed' : ''
        }`}
      >
        <div className="d-flex align-items-center">
          <Form.Check
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
            className="me-3"
          />
          <span className="todo-text">
            {todo.name}
          </span>
          {todo.completed && (
            <Badge bg="success" className="ms-2">
              Done
            </Badge>
          )}
        </div>
        <div>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => setShowEdit(true)}
            className="me-2 rounded-pill"
          >
            ✏️ Edit
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => dispatch(removeTodo(todo.id))}
            className="rounded-pill"
          >
            🗑 Remove
          </Button>
        </div>
      </ListGroup.Item>

      <EditTodoModal
        show={showEdit}
        onHide={() => setShowEdit(false)}
        todo={todo}
        onSave={(newName) => {
          dispatch(updateTodoName({ id: todo.id, name: newName }));
          setShowEdit(false);
        }}
      />
    </>
  );
}
