import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the Example component to avoid antd Jest compatibility issues
jest.mock('./Example', () => {
  return function MockExample() {
    return <div>Example Component</div>;
  };
});

test('renders app with example component', () => {
  render(<App />);
  const exampleElement = screen.getByText(/Example Component/i);
  expect(exampleElement).toBeInTheDocument();
});
