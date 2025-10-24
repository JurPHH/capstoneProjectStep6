import React from 'react';
import { render, screen } from '@testing-library/react';
import { ToastProvider, useToasts } from '../../components/ToastContext';

function Demo() {
  const { addToast } = useToasts();
  return <button onClick={() => addToast('Title', 'Message', 'Logged Action')}>Fire</button>;
}

test('ToastProvider renders toasts', async () => {
  render(<ToastProvider><Demo /></ToastProvider>);
  screen.getByText('Fire').click();
  expect(await screen.findByText('Title')).toBeInTheDocument();
  expect(await screen.findByText('Message')).toBeInTheDocument();
});
