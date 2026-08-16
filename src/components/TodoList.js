import TodoItem from './TodoItem';

function TodoList({ todos, filter, onToggle, onDelete, onUpdate }) {
  if (todos.length === 0) {
    const emptyMessage =
      filter === 'all'
        ? 'No todos yet. Add one above!'
        : `No ${filter === 'active' ? 'active' : 'completed'} todos.`;

    return (
      <ul className="todo-list">
        <li className="todo-empty">{emptyMessage}</li>
      </ul>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}

export default TodoList;
