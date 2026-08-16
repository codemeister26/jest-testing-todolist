import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

// Step 2: Basic render test
test('renders todo app heading', () => {
  render(<App />);
  expect(screen.getByText(/my todo list/i)).toBeInTheDocument();
});

test('adds a new todo', async () => {
  render(<App />);

  await userEvent.type(screen.getByPlaceholderText(/add a new todo/i), 'Buy milk');
  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});

// Step 4: Empty input validation
test('shows error when adding empty todo', async () => {
  render(<App />);

  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(screen.getByText(/please enter a todo/i)).toBeInTheDocument();
});

// Step 5: Complete a todo
test('marks todo as completed', async () => {
  render(<App />);

  await userEvent.type(screen.getByPlaceholderText(/add a new todo/i), 'Buy milk');
  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  const checkbox = screen.getByRole('checkbox');
  expect(checkbox).not.toBeChecked();

  await userEvent.click(checkbox);

  expect(checkbox).toBeChecked();
});

// Step 6: Delete a todo
test('deletes a todo', async () => {
  render(<App />);

  await userEvent.type(screen.getByPlaceholderText(/add a new todo/i), 'Buy milk');
  await userEvent.click(screen.getByRole('button', { name: /add/i }));

  expect(screen.getByText('Buy milk')).toBeInTheDocument();

  await userEvent.click(screen.getByLabelText(/delete todo/i));

  expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
});
