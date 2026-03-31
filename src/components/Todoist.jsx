import { useTodos } from '../hooks/useTodos';
import { TodoInput } from './TodoInput';
import { Todos } from './Todos';
import './Todoist.css';

export function Todoist() {
  const { todos, setTodos, addTodo, deleteTodo, clearTodos } = useTodos();
  
  return (
    <div id="todoist">
      <h1 id="todoist-heading">
        TODOIST
      </h1>
      <Todos 
        todos={todos}
        setTodos={setTodos}
        deleteTodo={deleteTodo}
      />
      <TodoInput 
        addTodo={addTodo}
        clearTodos={clearTodos}
      />
    </div>
  );
}