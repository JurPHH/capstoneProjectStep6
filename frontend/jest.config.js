module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup/setupTests.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/tests/setup/styleMock.js',
    '\\.(gif|png|jpg|jpeg|svg)$': '<rootDir>/tests/setup/fileMock.js',
    '^react-router-dom$': require.resolve('react-router-dom'),
  },
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest'
  },
  testMatch: ['**/__tests__/**/*.test.js'],
  verbose: true,
};
