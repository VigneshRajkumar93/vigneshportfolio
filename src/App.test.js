import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the academic portfolio and its main sections', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Dr. S.R. Vignesh' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Publications' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Conference Papers' })).toBeInTheDocument();
  expect(screen.getByText('Analysis on energy harvesting techniques for underwater wireless sensor networks')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Publications' })).toBeInTheDocument();
});
