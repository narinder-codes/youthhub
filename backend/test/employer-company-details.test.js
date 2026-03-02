const Joi = require('joi');
const validation = require('../employer/employer-company-details/validations/employer-company-details.validation');
const employerCompanyDetailsDbController = require('../db_models/employer/employer-company-details.model');
const profileDbController = require('../db_models/employer/employer-profile.model');
const controller = require('../employer/employer-company-details/controller/employer-company-details.controller');
const apm = require('../middleware/apm');
const routes = require('../employer/employer-company-details/routes/employer-company-details.route');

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

    return expect(validation.getEmployerCompanyDetailsValidation(user)).resolves.toEqual();
  });
});

describe('employerCompanyDetailsValidation', () => {
  it('should validate employer company details', async () => {
    const user = {
      user_id: '123456',
      employer_company_name: 'ABC Corp',
      employer_company_phone_number: '123-456-7890',
      employer_company_email_id: 'info@abccorp.com',
      employer_office_address: '123 Main St, Anytown, USA',
      employer_company_pan_number: 'ABCDE1234F',
      employer_address_proof: 'address_proof.jpg',
      employer_utility_bill: 'utility_bill.jpg',
    };

    const result = await validation.employerCompanyDetailsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateEmployerCompanyDetailsValidation', () => {
  it('should validate employer company details', async () => {
    const user = {
      user_id: '123456',
      employer_company_name: 'ABC Corp',
      employer_company_phone_number: '123-456-7890',
      employer_company_email_id: 'info@abccorp.com',
      employer_office_address: '123 Main St, Anytown, USA',
      employer_company_pan_number: 'ABCDE1234F',
      employer_address_proof: 'address_proof.jpg',
      employer_utility_bill: 'utility_bill.jpg',
    };

    const result = await validation.updateEmployerCompanyDetailsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('employerCompanyDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id:'123' },
      query: { role:'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerCompanyDetailsDbController.employerCompanyDetails = jest.fn().mockResolvedValue(mockResponse);
    profileDbController.employerProfilePercentage = jest.fn().mockResolvedValue(); // Mock the profileDbController method

    await controller.employerCompanyDetails(req, res);

    expect(validation.employerCompanyDetailsValidation).toHaveBeenCalledWith(req.body);
    expect(employerCompanyDetailsDbController.employerCompanyDetails).toHaveBeenCalledWith(req.body);
    expect(profileDbController.employerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id:'123' },
      query: { role:'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.employerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer company details retrieval', async () => {
    const req = {
      body: { user_id: '123'},
      query: { role:'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerCompanyDetailsValidation = jest.fn().mockResolvedValue({ error: null });
    employerCompanyDetailsDbController.employerCompanyDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('getEmployerCompanyDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: 'mock_user_id' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerCompanyDetailsDbController.getEmployerCompanyDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.getEmployerCompanyDetails(req, res);

    expect(validation.getEmployerCompanyDetailsValidation).toHaveBeenCalledWith('mock_user_id');
    expect(employerCompanyDetailsDbController.getEmployerCompanyDetails).toHaveBeenCalledWith('mock_user_id');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: 'mock_invalid_user_id' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.getEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer company details retrieval', async () => {
    const req = {
      body: { user_id: 'mock_user_id' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue({ error: null });
    employerCompanyDetailsDbController.getEmployerCompanyDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('updateEmployerCompanyDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123'},
      auth: { preferred_username: 'mock_phone_number' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerCompanyDetailsDbController.updateEmployerCompanyDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateEmployerCompanyDetails(req, res);

    expect(validation.updateEmployerCompanyDetailsValidation).toHaveBeenCalledWith(req.body);
    expect(employerCompanyDetailsDbController.updateEmployerCompanyDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);

  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123'},
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.updateEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer company details update', async () => {
    const req = {
      body: { user_id: '123'},
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.updateEmployerCompanyDetailsValidation = jest.fn().mockResolvedValue({ error: null });
    employerCompanyDetailsDbController.updateEmployerCompanyDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerCompanyDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});