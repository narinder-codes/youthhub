const request = require('request'); // Import the request library
const easyApplyAPI = require('../partner/partner/freshersworld');

describe('easyApplyAPI function', () => {
  it('should handle a successful response with status code 200', () => {
    // Mock the input parameters
    const body = {
      // provide sample data for the body
    };

    const partnerConfig = {
      partnerURL: 'https://partner-api-url.com',
      partnerAuth: 'Bearer token',
      // provide any other required configurations
    };

    const mockCallback = jest.fn(); // Mock the callback function

    // Mock the request.post function
    request.post = jest.fn((url, options, callback) => {
      // Simulate a successful response with status code 200
      const mockResponse = {}; // provide a sample response
      callback(null, { statusCode: 200 }, mockResponse);
    });

    // Call the easyApplyAPI function
    easyApplyAPI.easyApplyAPI(body, partnerConfig, mockCallback);

    // Expectations
    expect(request.post).toHaveBeenCalled(); // Verify that the request.post function was called
    expect(mockCallback).toHaveBeenCalledWith(null, {}); // Verify that the callback was called with the correct parameters
  });

  it('should handle an error response or non-200 status code', () => {
    // Mock the input parameters
    const body = {
      // provide sample data for the body
    };

    const partnerConfig = {
      partnerURL: 'https://partner-api-url.com',
      partnerAuth: 'Bearer token',
      // provide any other required configurations
    };

    const mockCallback = jest.fn(); // Mock the callback function

    // Mock the request.post function to simulate an error or non-200 status code
    request.post = jest.fn((url, options, callback) => {
      // Simulate an error or non-200 status code
      const mockError = new Error('Mock error message');
      callback(mockError, { statusCode: 400 }, null);
    });

    // Call the easyApplyAPI function
    easyApplyAPI.easyApplyAPI(body, partnerConfig, mockCallback);

    // Expectations
    expect(request.post).toHaveBeenCalled(); // Verify that the request.post function was called
    expect(mockCallback).toHaveBeenCalledWith(new Error('Mock error message'), null); // Verify that the callback was called with the correct parameters
  });
});