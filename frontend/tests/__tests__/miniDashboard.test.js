import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import MiniDashboard from '../../components/MiniDashboard';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.mock('axios');

test('MiniDashboard shows username, points and badges', async () => {
  axios.get.mockImplementation((url) => {
    if (url.includes('/api/users/me')) return Promise.resolve({ data: { username: 'demo', totalPoints: 123, badges: ['B1'] } });
    if (url.includes('/api/badges')) return Promise.resolve({ data: [{ id: 'B1', name: 'Starter' }] });
    return Promise.resolve({ data: [] });
  });

  renderWithProviders(<MiniDashboard refreshTrigger={0} />);
  await waitFor(() => {
    expect(screen.getByText('demo')).toBeInTheDocument();
    expect(screen.getByText(/123/)).toBeInTheDocument();
    expect(screen.getByText(/Starter/)).toBeInTheDocument();
  });
});
