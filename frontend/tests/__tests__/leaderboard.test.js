import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import Leaderboard from '../../pages/Leaderboard';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.mock('axios');

test('Leaderboard lists users from API', async () => {
  axios.get.mockResolvedValueOnce({ data: [
    { _id: '1', username: 'Alice', totalPoints: 100 },
    { _id: '2', username: 'Bob', totalPoints: 70 }
  ]});
  renderWithProviders(<Leaderboard />);

  await waitFor(() => {
    expect(screen.getByText(/Alice/)).toBeInTheDocument();
    expect(screen.getByText(/100 pts/)).toBeInTheDocument();
    expect(screen.getByText(/Bob/)).toBeInTheDocument();
  });
});
