// Auto-mock for @aws-sdk/* packages in unit tests
// These live in the Lambda layer and aren't installed locally
const mockFn = () => jest.fn().mockImplementation(function() {
  return { send: jest.fn().mockResolvedValue({}) };
});

module.exports = new Proxy({}, {
  get: (_, prop) => {
    if (prop === '__esModule') return true;
    // getSignedUrl is a plain async function, not a constructor
    if (prop === 'getSignedUrl') return jest.fn().mockResolvedValue('https://mock-signed-url.example.com');
    return mockFn();
  },
});
