const request = require('request');
const Joi = require('joi');
const validation = require('../app-version/validations/app-version.validation');
const appVersionDBModel = require('../db_models/app-version/app-version.model');
const apm = require('../middleware/apm'); // Import any required modules
const appVersion = require('../app-version/controller/app-version.controller');

//for validation
describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getAppVersionValidation(user)).resolves.toEqual();
  });
});

describe('updateAppVersionValidation', () => {
  it('should validate app version update', async () => {
    const user = {
      user_id: '123456',
      login_id: 'user123',
      role: 'admin',
      app_version: '1.2.3',
    };

    const result = await validation.updateAppVersionValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('loadAppVersionValidation', () => {
  it('should validate app version loading', async () => {
    const user = {
      user_id: '123456',
      app_version: '1.2.3',
      release_date: new Date(),
      critical_release: true,
      release_comments: 'This is a critical release.',
    };

    const result = await validation.loadAppVersionValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});
//for controllers
describe('updateAppVersion', () => {
  it('should handle validation error', async () => {
    const req = { body: { /* invalid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateAppVersionValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await appVersion.updateAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should update app version details successfully', async () => {
    const req = { body: { /* valid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateAppVersionValidation = jest.fn().mockResolvedValue({}); // No validation error
    appVersionDBModel.updateAppVersionDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await appVersion.updateAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* valid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateAppVersionValidation = jest.fn().mockResolvedValue({}); // No validation error
    appVersionDBModel.updateAppVersionDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await appVersion.updateAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('loadAppVersion', () => {
  it('should handle validation error', async () => {
    const req = { body: { /* invalid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.loadAppVersionValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await appVersion.loadAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should update app version details successfully', async () => {
    const req = { body: { /* valid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.loadAppVersionValidation = jest.fn().mockResolvedValue({}); // No validation error
    appVersionDBModel.loadAppVersionDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await appVersion.loadAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* valid body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.loadAppVersionValidation = jest.fn().mockResolvedValue({}); // No validation error
    appVersionDBModel.loadAppVersionDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await appVersion.loadAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getAppVersion', () => {
  it('should get app version details successfully', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    appVersionDBModel.getAppVersionDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await appVersion.getAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    appVersionDBModel.getAppVersionDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await appVersion.getAppVersion(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});