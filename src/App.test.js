import { render, screen } from '@testing-library/react';
import App from './App';

test('renders presentation title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Gouvernance de Projet Institutionnel/i);
  expect(titleElement).toBeInTheDocument();
});