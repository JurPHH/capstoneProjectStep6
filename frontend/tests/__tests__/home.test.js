import React from 'react';
import { screen } from '@testing-library/react';
import Home from '../../pages/Home';
import { renderWithProviders } from '../setup/test-utils';

test('Home renders hero and CTAs', () => {
  renderWithProviders(<Home />);
  expect(screen.getByText(/Welcome to EcoEcho/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Get Started/i })).toHaveAttribute('href', '/signup');
  expect(screen.getByRole('link', { name: /Browse actions/i })).toHaveAttribute('href', '/actions');
});
