import { useState, useRef } from "react";
import './TodoInput.css';

export function TodoInput({ addTodo, clearTodos }) {
  const [todoValue, setTodoValue] = useState('');
  const inputRef = useRef(null);

  const saveTodoInput = () => {
    inputRef.current.focus();
    if (!todoValue.trim()) return;

    addTodo(todoValue);

    setTodoValue('');
  }

  const handleTodoInput = (event) => {
    if (event.key === 'Enter') {
      saveTodoInput();

    } else if (event.key === 'Escape') {
      inputRef.current.blur();
    }
  }
  
  return (
    <div id="todo-input-container">
      <input
        id="todo-input"  
        ref={inputRef}
        placeholder="Enter your todo"
        type="text"
        value={todoValue}
        onChange={e => setTodoValue(e.target.value)}
        onKeyDown={handleTodoInput}
      />

      <button 
        id="add-todo-button"
        onClick={saveTodoInput}
      >ADD</button>

      <button
        id="clear-todos-button"
        onClick={clearTodos}
      >CLEAR</button>
    </div>
  )
}
