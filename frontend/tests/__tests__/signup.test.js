import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Signup from '../../pages/Signup';
import { renderWithProviders } from '../setup/test-utils';
import axios from 'axios';

jest.spyOn(window, 'alert').mockImplementation(() => {});
delete window.location;
window.location = { href: '/' };

jest.mock('axios');

test('Signup success stores token and redirects', async () => {
  axios.post.mockResolvedValueOnce({ data: { token: 't', user: { username: 'neo' } } });
  renderWithProviders(<Signup />);

  await userEvent.type(screen.getByPlaceholderText(/username/i), 'neo');
  await userEvent.type(screen.getByPlaceholderText(/email/i), 'neo@example.com');
  await userEvent.type(screen.getByPlaceholderText(/password/i), 'p');
  await userEvent.click(screen.getByRole('button', { name: /sign up/i }));

  await waitFor(() => {
    expect(localStorage.getItem('token')).toBe('t');
    expect(window.alert).toHaveBeenCalledWith(expect.stringMatching(/Account created/i));
    expect(window.location.href).toBe('/dashboard');
  });
});
