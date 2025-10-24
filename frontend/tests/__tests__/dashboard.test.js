import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import Dashboard from '../../pages/Dashboard';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.mock('axios');

beforeEach(() => {
  axios.get.mockReset();
  localStorage.setItem('token', 'T');
});

test('Dashboard shows user info, badges and last actions', async () => {
  axios.get.mockImplementation((url) => {
    if (url.includes('/api/users/me')) {
      return Promise.resolve({ data: {
        username: 'demo', totalPoints: 40, badges: ['B-1'], actions: [
          { actionName: 'Recycle plastic', score: 10, date: new Date().toISOString() }
        ]
      }});
    }
    if (url.includes('/api/badges')) {
      return Promise.resolve({ data: [{ id: 'B-1', name: 'First Steps' }] });
    }
    return Promise.resolve({ data: [] });
  });

  renderWithProviders(<Dashboard />);
  expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
  await waitFor(() => {
    expect(screen.getByText(/Hello, demo/)).toBeInTheDocument();
    expect(screen.getByText(/Total Points/)).toBeInTheDocument();
    expect(screen.getByText(/First Steps/)).toBeInTheDocument();
  });
});
