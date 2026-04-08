import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio hero and contact actions', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      name: /java full-stack developer building practical, database-driven web products/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /download cv/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument();
});
