const Joi = require('joi');
const validation = require('../employer/employer-top-job-list/validations/employer-top-job-list.validation');
const employerTopJobListDbController = require('../db_models/employer/employer-top-job-list.model');
const controller = require('../employer/employer-top-job-list/controller/employer-top-job-list.controller');
const routes = require('../employer/employer-top-job-list/routes/employer-top-job-list.route');
const apm = require('../middleware/apm');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  routes(mockApp);
});

describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerTopJobListValidation(user)).resolves.toEqual();
  });
});
//for controllers

describe('getEmployerTopJobListDetails', () => {
  it('should handle getEmployerTopJobList validation and return the response', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerTopJobListValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerTopJobListDbController.getEmployerTopJobListDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.getEmployerTopJobListDetails(req, res);

    expect(validation.getEmployerTopJobListValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(employerTopJobListDbController.getEmployerTopJobListDetails).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
  });

  it('should handle getEmployerTopJobList validation error and return the error message', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }]} }; // Mock the validation error result

    validation.getEmployerTopJobListValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerTopJobListDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during getEmployerTopJobList processing', async () => {
    const req = { body: { user_id:'123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getEmployerTopJobListValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerTopJobListDetails(req, res);

    expect(res.send).toHaveBeenCalledWith({ statusCode: 500 });
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('getEmployerCandidateList', () => {
  it('should return the response from employerTopJobListDbController', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockResponse = { statusCode: 200, /* mock response data */ };

    employerTopJobListDbController.getEmployerCandidateListDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerCandidateList(req, res);

    expect(employerTopJobListDbController.getEmployerCandidateListDetails).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });
  });

  it('should handle internal server error during employerTopJobListDbController processing', async () => {
    const req =  { body: { user_id: '123' } };;
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    employerTopJobListDbController.getEmployerCandidateListDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerCandidateList(req, res);

    expect(res.send).toHaveBeenCalledWith({ statusCode: 500 });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

// describe('getEmployerTopJobListValidation', () => {
//   it('should validate user_id as required string', async () => {
//     // Mock user object
//     const user = {
//       user_id: 'mockedUserId'
//     };

//     try {
//       // Call the validation function
//       const validationResult = await validation.getEmployerTopJobListValidation(user);

//       // Assert the validation result
//       expect(validationResult.error).toBeNull(); 
//       expect(validationResult.value.user_id).toBe('mockedUserId'); // Ensure user_id is validated correctly
//     } catch (error) {
//       // Handle any unexpected errors
//       throw error;
//     }
//   });

//   it('should return validation error for missing user_id', async () => {
//     // Mock user object with missing user_id
//     const user = {};

//     try {
//       // Call the validation function
//       const validationResult = await validation.getEmployerTopJobListValidation(user);

//       // Assert the validation result
//       expect(validationResult.error).not.toBeNull(); // Ensure validation error for missing user_id
//       expect(validationResult.error.details[0].message).toBe('"user_id" is required'); // Ensure correct validation error message
//     } catch (error) {
//       // Handle any unexpected errors
//       throw error;
//     }
//   });
// });