function TodoForm({ inputValue, error, onInputChange, onAdd, onKeyDown }) {
  return (
    <div className="todo-form-wrapper">
      <div className="todo-form">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="button" onClick={onAdd}>
          Add
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default TodoForm;
