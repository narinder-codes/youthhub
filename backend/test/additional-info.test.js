const Joi = require('joi');
const validation = require('../jobseeker/additional_info/validations/additional-info.validation');
const additionalInfoDbController = require('../db_models/jobseeker/additional-info.model');
const controller = require('../jobseeker/additional_info/controller/additional-info.controller');
const apm = require('../middleware/apm')
const additionalInfoRoutes = require('../jobseeker/additional_info/routes/additional-info.route');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  additionalInfoRoutes(mockApp);
});

//for validations 

describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getAdditionalInfoValidation(user)).resolves.toEqual();
  });
});

describe('additionalInfoValidation', () => {
  it('should validate additional user info', async () => {
    const user = {
      user_id: '123456',
      preffered_industries: ['IT'],
      preferred_job_type: 'Full-time',
      preferred_mode_of_work: 'Remote',
      preffered_work_time: '9am-5pm',
      additional_link: 'https://example.com',
    };

    const result = await validation.additionalInfoValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateAdditionalInfoValidation', () => {
  it('should validate updated additional user info', async () => {
    const user = {
      user_id: '123456',
      preffered_industries: ['IT'],
      preferred_job_type: 'Full-time',
      preferred_mode_of_work: 'Remote',
      preffered_work_time: '9am-5pm',
      additional_link: 'https://example.com',
    };

    const result = await validation.updateAdditionalInfoValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('additionalInfo', () => {
  it('should handle additional info validation and return the response', async () => {
    const req = { body: {user_id: '123456'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.additionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    additionalInfoDbController.additionalInfo = jest.fn().mockResolvedValue(mockResponse);

    await controller.additionalInfo(req, res);

    expect(validation.additionalInfoValidation).toHaveBeenCalledWith({user_id: '123456'});
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
  });

  it('should handle additional info validation error and return the error message', async () => {
    const req = { body: {user_id: '123456'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid additional info data' }]} }; // Mock the validation error result

    validation.additionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.additionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid additional info data' });
  });

  it('should handle internal server error during additional info processing', async () => {
    const req = { body: {user_id: '123456'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.additionalInfoValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.additionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getAdditionalInfo', () => {
  it('should handle getAdditionalInfo validation and return the response', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    additionalInfoDbController.getAdditionalInfo = jest.fn().mockResolvedValue(mockResponse);

    await controller.getAdditionalInfo(req, res);

    expect(validation.getAdditionalInfoValidation).toHaveBeenCalledWith('1234');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });
  });

  it('should handle getAdditionalInfo validation error and return the error message', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid user id' }] }}; // Mock the validation error result

    validation.getAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getAdditionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user id' });
  });

  it('should handle internal server error during getAdditionalInfo processing', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getAdditionalInfoValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getAdditionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateAdditionalInfo', () => {
  it('should handle updateAdditionalInfo validation and return the response', async () => {
    const req = { body: { user_id:'1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    additionalInfoDbController.updateAdditionalInfo = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateAdditionalInfo(req, res);

    expect(validation.updateAdditionalInfoValidation).toHaveBeenCalledWith( { user_id:'1234' });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });
  });

  it('should handle updateAdditionalInfo validation error and return the error message', async () => {
    const req = { body: {  user_id:'1234'  } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.updateAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateAdditionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during updateAdditionalInfo processing', async () => {
    const req = { body: {  user_id:'1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateAdditionalInfoValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateAdditionalInfo(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});