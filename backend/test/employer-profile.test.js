const Joi = require('joi');
const validation = require('../employer/employer-profile/validations/employer-profile.validation');
const profileDbController = require('../db_models/employer/employer-profile.model');
const apm = require('../middleware/apm');
const controller = require('../employer/employer-profile/controller/employer-profile.controller');
const routes = require('../employer/employer-profile/routes/employer-profile.route');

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

describe('Validation for user_id getEmployerProfileValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerProfileValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getEmployerProfilePercentageValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerProfilePercentageValidation(user)).resolves.toEqual();
  });
});

describe('employerProfileValidation', () => {
  it('should validate employer profile', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      employer_official_email: 'john.doe@example.com',
    };

    const result = await validation.employerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('employerProfileUIDValidation', () => {
  it('should validate employer profile UID', async () => {
    const user = {
      user_id: '123456',
      uid_feedback: 5,
    };

    const result = await validation.employerProfileUIDValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateEmployerProfileValidation', () => {
  it('should validate employer profile', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      employer_official_email: 'john.doe@example.com',
    };

    const result = await validation.updateEmployerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});
//for controllers

describe('employerProfile', () => {
  it('should handle valid input details', async () => {
    const req = { body: { user_id: '123456' }, query: { role: 'employer' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input

    validation.employerProfileValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.employerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* mock response data */ });
    profileDbController.employerProfilePercentage = jest.fn().mockResolvedValue(/* mock response data */);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfile(req, res);

    expect(validation.employerProfileValidation).toHaveBeenCalled();
    expect(profileDbController.employerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(profileDbController.employerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });
  });

  it('should handle invalid input details', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.employerProfileValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile processing', async () => {
    const req = { body: {user_id: '123456' }, query: { role:'employer' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerProfileValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.employerProfileDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('employerProfileUID', () => {
  it('should handle valid input details', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.employerProfileUIDDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(validation.employerProfileUIDValidation).toHaveBeenCalled();
    expect(profileDbController.employerProfileUIDDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });

  });

  it('should handle invalid input details', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }]} }; // Mock the validation error for invalid input

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile UID processing', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.employerProfileUIDDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('employerProfileUID', () => {
  it('should handle valid input details', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.employerProfileUIDDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(validation.employerProfileUIDValidation).toHaveBeenCalled();
    expect(profileDbController.employerProfileUIDDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input details', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile UID processing', async () => {
    const req = { body: { user_id: '123456' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerProfileUIDValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.employerProfileUIDDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateEmployerProfile', () => {
  it('should handle valid input details', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'employer'}, auth: { preferred_username:'1234567890' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateEmployerProfileValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.updateEmployerProfileDetails = jest.fn().mockResolvedValue(mockResponse);
    profileDbController.employerProfilePercentage = jest.fn().mockResolvedValue(); // Mock the employerProfilePercentage method
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerProfile(req, res);

    expect(validation.updateEmployerProfileValidation).toHaveBeenCalled();
    expect(profileDbController.updateEmployerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(profileDbController.employerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input details', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'employer'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error for invalid input

    validation.updateEmployerProfileValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile update', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'employer'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.updateEmployerProfileValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.updateEmployerProfileDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('employerProfilePercentage', () => {
  it('should handle valid input', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerProfilePercentageValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.getEmployerProfilePercentage = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfilePercentage(req, res);

    expect(validation.getEmployerProfilePercentageValidation).toHaveBeenCalled();
    expect(profileDbController.getEmployerProfilePercentage).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = { body: { user_id: '1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid user ID' }] }}; // Mock the validation error for invalid input

    validation.getEmployerProfilePercentageValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfilePercentage(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user ID' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile percentage retrieval', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerProfilePercentageValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.getEmployerProfilePercentage = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerProfilePercentage(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerProfile', () => {
  it('should handle valid input', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerProfileValidation = jest.fn().mockResolvedValue(mockValidationResult);
    profileDbController.getEmployerProfileDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerProfile(req, res);

    expect(validation.getEmployerProfileValidation).toHaveBeenCalled();
    expect(profileDbController.getEmployerProfileDetails).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid user ID' }] }}; // Mock the validation error for invalid input

    validation.getEmployerProfileValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user ID' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during profile details retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerProfileValidation = jest.fn().mockResolvedValue({ error: null });
    profileDbController.getEmployerProfileDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});