import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Signin from '../../pages/Signin';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.spyOn(window, 'alert').mockImplementation(() => {});
delete window.location;
window.location = { href: '/' };

jest.mock('axios');

test('Signin success stores token and redirects', async () => {
  axios.post.mockResolvedValueOnce({ data: { token: 't', user: { username: 'demo' } } });
  renderWithProviders(<Signin />);

  await userEvent.type(screen.getByPlaceholderText(/email/i), 'demo@example.com');
  await userEvent.type(screen.getByPlaceholderText(/password/i), 'secret');
  await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

  await waitFor(() => {
    expect(localStorage.getItem('token')).toBe('t');
    expect(window.alert).toHaveBeenCalledWith(expect.stringMatching(/Logged in/i));
    expect(window.location.href).toBe('/dashboard');
  });
});
