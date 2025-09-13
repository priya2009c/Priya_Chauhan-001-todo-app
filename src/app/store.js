import { configureStore } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';

// Ensure preloaded state always has the correct shape
const loadState = () => {
  try {
    const saved = localStorage.getItem('todosState');
    if (saved) {
      const parsed = JSON.parse(saved);
      // validate shape
      if (parsed && parsed.todos && Array.isArray(parsed.todos.todos)) {
        return parsed;
      }
    }
    return { todos: { todos: [] } };
  } catch (e) {
    return { todos: { todos: [] } };
  }
};

const store = configureStore({
  reducer: {
    todos: todosReducer
  },
  preloadedState: loadState()
});

// Save to localStorage whenever state changes
store.subscribe(() => {
  localStorage.setItem('todosState', JSON.stringify(store.getState()));
});

export default store;
