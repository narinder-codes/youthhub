const request = require('request'); // Import the request library
const easyApplyAPI = require('../partner/partner/flyvheel');

describe('easyApplyAPI function', () => {
  it('should make a POST request to partner URL with the correct body and headers', () => {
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
      // Verify the URL, headers, and body in the request
      expect(url).toBe(partnerConfig.partnerURL);
      expect(options.headers['Content-Type']).toBe('application/json');
      expect(options.headers['Authorization']).toBe(partnerConfig.partnerAuth);
      expect(options.json).toEqual({
        user_name: body.user_name,
        email_id: body.email_id,
        mobile_no: body.mobile_no,
        dob: body.dob,
        city: body.city,
        experience: body.experience,
        education: body.education,
        skill: body.skill,
        role: body.role,
        resume: body.resume,
        job_id: body.job_id
      });
      
      // Simulate a successful response
      const mockResponse = {}; // provide a sample response
      callback(null, mockResponse, JSON.stringify(mockResponse));
    });

    // Call the easyApplyAPI function
    easyApplyAPI.easyApplyAPI(body, partnerConfig, mockCallback);

    // Expectations
    expect(request.post).toHaveBeenCalled(); // Verify that the request.post function was called
    expect(mockCallback).toHaveBeenCalledWith(null, "{}"); // Verify that the callback was called with the correct parameters
  });

  it('should handle errors and call the callback with the error', () => {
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

    // Mock the request.post function to simulate an error
    request.post = jest.fn((url, options, callback) => {
      // Simulate an error
      const mockError = new Error('Mock error message');
      callback(mockError, null, null);
    });

    // Call the easyApplyAPI function
    easyApplyAPI.easyApplyAPI(body, partnerConfig, mockCallback);

    // Expectations
    expect(request.post).toHaveBeenCalled(); // Verify that the request.post function was called
    expect(mockCallback).toHaveBeenCalledWith(expect.any(Error), null); // Verify that the callback was called with an error
  });

});
