import { render, screen } from '@testing-library/react';
import App from './App';

test('renders four quarters with circles', () => {
  render(<App />);
  const quarters = document.querySelectorAll('.quarter');
  const circles = document.querySelectorAll('.circle');
  expect(quarters.length).toBe(4);
  expect(circles.length).toBe(4);
});
