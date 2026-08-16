import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from './TodoForm';

// Step 7: TodoForm component tests (isolated with mock props)
test('TodoForm calls onAdd when Add button is clicked', async () => {
  const onAdd = jest.fn();

  render(
    <TodoForm
      inputValue=""
      error=""
      onInputChange={jest.fn()}
      onAdd={onAdd}
      onKeyDown={jest.fn()}
    />
  );

  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(onAdd).toHaveBeenCalledTimes(1);
});

test('TodoForm calls onInputChange when user types', async () => {
  const onInputChange = jest.fn();

  render(
    <TodoForm
      inputValue=""
      error=""
      onInputChange={onInputChange}
      onAdd={jest.fn()}
      onKeyDown={jest.fn()}
    />
  );

  await userEvent.type(screen.getByPlaceholderText(/add a new todo/i), 'a');

  expect(onInputChange).toHaveBeenCalled();
});

test('TodoForm displays error message when error prop is provided', () => {
  render(
    <TodoForm
      inputValue=""
      error="Please enter a todo"
      onInputChange={jest.fn()}
      onAdd={jest.fn()}
      onKeyDown={jest.fn()}
    />
  );

  expect(screen.getByText(/please enter a todo/i)).toBeInTheDocument();
});
