import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

// the particles background needs a real canvas, which jsdom doesn't have
vi.mock('react-particles-js', () => ({ default: () => null }));

test('shows the sign-in form first', () => {
  const { getByLabelText, getByDisplayValue } = render(<App />);
  expect(getByLabelText('Email')).toBeInTheDocument();
  expect(getByLabelText('Password')).toBeInTheDocument();
  expect(getByDisplayValue('Sign in')).toBeInTheDocument();
});
