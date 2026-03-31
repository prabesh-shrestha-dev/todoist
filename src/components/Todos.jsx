import { useEffect, useRef } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import './Todos.css';

function Todo({ todo }) {
  return (
    <div className="todo">
      {todo.task}
    </div>
  );
}

export function Todos({ todos, setTodos, deleteTodo }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView( { behavior: 'smooth' } );
  }, [todos]);

  const handleDragEnd = (result) => {
    const { source, destination } = result;

    // dropped outside the list
    if (!destination) return;

    // no change
    if (source.index === destination.index) return;

    // create a new array with reordered todos
    const updatedTodos = Array.from(todos);
    const [movedTodo] = updatedTodos.splice(source.index, 1);
    updatedTodos.splice(destination.index, 0, movedTodo);

    setTodos(updatedTodos);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="todos-droppable">
        {/* render function with 'provided' */}
        {(provided) => (
          <div 
            id="todos-container"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {todos.map((todo, index) => (
              <Draggable 
                key={todo.id}
                draggableId={todo.id}
                index={index}
              >
                {(provided, snapshot) => (
                  <div 
                    className={`todo-container 
                      ${snapshot.isDragging ? "dragging" : ""}`}
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      ...provided.draggableProps.style,
                    }}
                  >
                    <Todo todo={todo} />
                    <button
                      onClick={() => deleteTodo(todo.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            <div ref={bottomRef} />
          </div>
        )}

      </Droppable>

    </DragDropContext>
  );
}