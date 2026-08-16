import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoStats from './components/TodoStats';
import TodoList from './components/TodoList';
import './App.css';

const STORAGE_KEY = 'todo-list-items';

function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleInputChange = (value) => {
    setInputValue(value);
    if (error) setError('');
  };

  const handleAddTodo = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Please enter a todo');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
    setError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleUpdateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="App">
      <div className="todo-container">
        <h1>My Todo List</h1>
        <p className="subtitle">Stay organized, get things done.</p>

        <TodoForm
          inputValue={inputValue}
          error={error}
          onInputChange={handleInputChange}
          onAdd={handleAddTodo}
          onKeyDown={handleKeyDown}
        />

        <TodoStats
          total={todos.length}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={handleClearCompleted}
        />

        <TodoFilters filter={filter} onFilterChange={setFilter} />

        <TodoList
          todos={filteredTodos}
          filter={filter}
          onToggle={handleToggleComplete}
          onDelete={handleDeleteTodo}
          onUpdate={handleUpdateTodo}
        />
      </div>
    </div>
  );
}

export default App;
