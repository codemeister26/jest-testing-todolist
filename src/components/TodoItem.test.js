import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from './TodoItem';

const mockTodo = {
  id: 1,
  text: 'Buy milk',
  completed: false,
};

// Step 8: TodoItem component tests (edit flow + actions)
test('TodoItem renders todo text', () => {
  render(
    <TodoItem
      todo={mockTodo}
      onToggle={jest.fn()}
      onDelete={jest.fn()}
      onUpdate={jest.fn()}
    />
  );

  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});

test('TodoItem calls onToggle when checkbox is clicked', async () => {
  const onToggle = jest.fn();

  render(
    <TodoItem
      todo={mockTodo}
      onToggle={onToggle}
      onDelete={jest.fn()}
      onUpdate={jest.fn()}
    />
  );

  await userEvent.click(screen.getByRole('checkbox'));

  expect(onToggle).toHaveBeenCalledWith(1);
});

test('TodoItem calls onDelete when delete button is clicked', async () => {
  const onDelete = jest.fn();

  render(
    <TodoItem
      todo={mockTodo}
      onToggle={jest.fn()}
      onDelete={onDelete}
      onUpdate={jest.fn()}
    />
  );

  await userEvent.click(screen.getByLabelText(/delete todo/i));

  expect(onDelete).toHaveBeenCalledWith(1);
});

test('TodoItem updates todo text on edit', async () => {
  const onUpdate = jest.fn();

  render(
    <TodoItem
      todo={mockTodo}
      onToggle={jest.fn()}
      onDelete={jest.fn()}
      onUpdate={onUpdate}
    />
  );

  await userEvent.click(screen.getByRole('button', { name: /edit/i }));

  const editInput = screen.getByDisplayValue('Buy milk');
  await userEvent.clear(editInput);
  await userEvent.type(editInput, 'Buy almond milk');
  await userEvent.click(screen.getByRole('button', { name: /update/i }));

  expect(onUpdate).toHaveBeenCalledWith(1, 'Buy almond milk');
});

test('TodoItem cancels edit without calling onUpdate', async () => {
  const onUpdate = jest.fn();

  render(
    <TodoItem
      todo={mockTodo}
      onToggle={jest.fn()}
      onDelete={jest.fn()}
      onUpdate={onUpdate}
    />
  );

  await userEvent.click(screen.getByRole('button', { name: /edit/i }));

  const editInput = screen.getByDisplayValue('Buy milk');
  await userEvent.clear(editInput);
  await userEvent.type(editInput, 'Changed text');
  await userEvent.click(screen.getByRole('button', { name: /cancel/i }));

  expect(onUpdate).not.toHaveBeenCalled();
  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});
