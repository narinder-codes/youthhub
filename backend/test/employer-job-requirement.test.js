const Joi = require('joi');
const validation = require('../employer/employer-job-requirements/validations/employer-job-requirements.validation');
const employerJobRequirementsDbController = require('../db_models/employer/employer-job-requirements.model');
const controller = require('../employer/employer-job-requirements/controller/employer-job-requirements.controller');
const routes = require('../employer/employer-job-requirements/routes/employer-job-requirements.route');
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

    return expect(validation.getEmployerJobRequirementsValidation(user)).resolves.toEqual();
  });
});

describe('employerJobRequirementsValidation', () => {
  it('should validate employer job requirements', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      education_qualification: 'Bachelor\'s Degree',
      field_of_study: 'Computer Science',
      skills_required: 'JavaScript, React, Node.js',
      required_experience: '2 years',
      gender: 'Any',
      monthly_salary: '5000',
      additional_information: 'Additional information here',
      documents_required: 'Resume, Cover Letter',
    };

    const result = await validation.employerJobRequirementsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateEmployerJobRequirementsValidation', () => {
  it('should validate employer job requirements', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      education_qualification: 'Bachelor\'s Degree',
      field_of_study: 'Computer Science',
      skills_required: 'JavaScript, React, Node.js',
      required_experience: '2 years',
      gender: 'Any',
      monthly_salary: '5000',
      additional_information: 'Additional information here',
      documents_required: 'Resume, Cover Letter',
    };

    const result = await validation.updateEmployerJobRequirementsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('employerJobRequirements', () => {
  it('should handle valid input', async () => {
    const req = { body: {user_id:'12345'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerJobRequirementsDbController.employerJobRequirements = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerJobRequirements(req, res);

    expect(validation.employerJobRequirementsValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = { body:{user_id:'12345'}};
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.employerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during job requirements processing', async () => {
    const req = { body: {user_id: '123456'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerJobRequirementsValidation = jest.fn().mockResolvedValue({ error: null });
    employerJobRequirementsDbController.employerJobRequirements = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerJobRequirements', () => {
  it('should handle valid user ID', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid user ID
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerJobRequirementsDbController.getEmployerJobRequirements = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerJobRequirements(req, res);

    expect(validation.getEmployerJobRequirementsValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid user ID', async () => {
    const req = { body: { user_id:'123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid user ID' }] }}; // Mock the validation error for invalid user ID

    validation.getEmployerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user ID' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during job requirements retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerJobRequirementsValidation = jest.fn().mockResolvedValue({ error: null });
    employerJobRequirementsDbController.getEmployerJobRequirements = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('updateEmployerJobRequirements', () => {
  it('should handle valid input', async () => {
    const req = { body: {user_id:'123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateEmployerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerJobRequirementsDbController.updateEmployerJobRequirements = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerJobRequirements(req, res);

    expect(validation.updateEmployerJobRequirementsValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = { body: {user_id:'123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.updateEmployerJobRequirementsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during job requirements update', async () => {
    const req = { body:{user_id:'123' }};
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.updateEmployerJobRequirementsValidation = jest.fn().mockResolvedValue({ error: null });
    employerJobRequirementsDbController.updateEmployerJobRequirements = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerJobRequirements(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});