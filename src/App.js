import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import AddTodoForm from './features/todos/AddTodoForm';
import TodosList from './features/todos/TodosList';
import './App.css';

function App() {
  return (
    <div className="app-bg">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg rounded-4 border-0 todo-card">
              <Card.Header className="bg-primary text-white text-center rounded-top-4">
                <h3 className="mb-0 fw-bold">My Todo List</h3>
              </Card.Header>
              <Card.Body>
                <AddTodoForm />
                <hr />
                <TodosList />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
