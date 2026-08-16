function TodoStats({ total, activeCount, completedCount, onClearCompleted }) {
  return (
    <div className="todo-stats-bar">
      <div className="todo-stats">
        <span>{total} total</span>
        <span className="dot">·</span>
        <span>{activeCount} active</span>
        <span className="dot">·</span>
        <span>{completedCount} done</span>
      </div>
      {completedCount > 0 && (
        <button
          type="button"
          className="clear-completed-btn"
          onClick={onClearCompleted}
        >
          Clear completed
        </button>
      )}
    </div>
  );
}

export default TodoStats;
