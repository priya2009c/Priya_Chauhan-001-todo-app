import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  todos: [] 
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.todos.push(action.payload);
      },
      prepare(name) {
        return {
          payload: {
            id: nanoid(),
            name,
            completed: false
          }
        };
      }
    },
    toggleTodo(state, action) {
      const id = action.payload;
      const todo = state.todos.find(t => t.id === id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    removeTodo(state, action) {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
    updateTodoName(state, action) {
      const { id, name } = action.payload;
      const todo = state.todos.find(t => t.id === id);
      if (todo) {
        todo.name = name;
      }
    }
  }
});

export const { addTodo, toggleTodo, removeTodo, updateTodoName } = todosSlice.actions;
export default todosSlice.reducer;
