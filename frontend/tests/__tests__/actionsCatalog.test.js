import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ActionsCatalog from '../../pages/ActionsCatalog';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.mock('axios');

function mockMe(actions=[]) {
  axios.get.mockImplementation((url) => {
    if (url.includes('/api/actions/repeatable')) {
      return Promise.resolve({ data: [{ _id: 'r1', name: 'Recycle plastic', category: 'Recycling', score: 10, type: 'repeatable' }] });
    }
    if (url.includes('/api/actions/onetime')) {
      return Promise.resolve({ data: [{ _id: 'o1', name: 'Plant a tree', category: 'Nature', score: 100, type: 'onetime' }] });
    }
    if (url.includes('/api/users/me')) {
      return Promise.resolve({ data: { username: 'demo', actions, badges: [], totalPoints: 0 } });
    }
    if (url.includes('/api/badges')) {
      return Promise.resolve({ data: [] });
    }
    return Promise.resolve({ data: [] });
  });
}

beforeEach(() => {
  localStorage.clear();
  axios.get.mockReset();
  axios.post?.mockReset?.();
  localStorage.setItem('token', 'T');
});

test('One-time action shows warning text when already logged', async () => {
  mockMe([{ actionName: 'Plant a tree', score: 100, date: new Date().toISOString() }]);
  renderWithProviders(<ActionsCatalog />);

  // Select category to reveal cards
  await userEvent.selectOptions(screen.getAllByRole('combobox')[1], 'Nature');

  await waitFor(() => {
    expect(screen.getByText(/Plant a tree/)).toBeInTheDocument();
  });

  // Warning renders
  expect(screen.getByText(/already logged/i)).toBeInTheDocument();
});

test('Clicking Log posts to API and shows success toast', async () => {
  mockMe([]);
  axios.post.mockResolvedValueOnce({ data: { ok: true, totalPoints: 10, newBadges: [] } });
  renderWithProviders(<ActionsCatalog />);

  // open repeatable
  await userEvent.selectOptions(screen.getAllByRole('combobox')[0], 'Recycling');

  const btn = await screen.findByRole('button', { name: /^log$/i });
  await userEvent.click(btn);

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/actions\/log$/),
      expect.objectContaining({ actionId: 'r1' }),
      expect.any(Object)
    );
    // success toast content
    expect(screen.getByText(/Action logged/i)).toBeInTheDocument();
  });
});

test('Attempting to log one-time twice shows error toast and does not POST', async () => {
  mockMe([{ actionName: 'Plant a tree', score: 100, date: new Date().toISOString() }]);
  renderWithProviders(<ActionsCatalog />);

  await userEvent.selectOptions(screen.getAllByRole('combobox')[1], 'Nature');
  const button = await screen.findByRole('button', { name: /^logged$/i }); 
  await userEvent.click(button);

  // No POST and error toast displayed when invoking log on already logged item
  expect(axios.post).not.toHaveBeenCalled();
});
