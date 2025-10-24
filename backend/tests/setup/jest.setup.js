// Global Jest setup
jest.setTimeout(40000);

// Make unhandled rejections fail tests explicitly
process.on('unhandledRejection', (reason) => {
  throw reason;
});

// Quiet some noisy logs in tests
const err = console.error;
console.error = (...args) => {
  const first = (args[0] || '').toString();
  if (first.includes('DeprecationWarning')) return;
  err(...args);
};
