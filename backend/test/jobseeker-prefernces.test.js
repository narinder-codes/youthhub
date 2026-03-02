const Joi = require('joi');
const validation = require('../jobseeker/jobseeker-preferences/validations/jobseeker-preferences.validation');
const apm = require('../middleware/apm');
const controller = require('../jobseeker/jobseeker-preferences/controller/jobseeker-preferences.controller'); 
const preferencesDbController = require('../db_models/jobseeker/jobseeker-preferences.model');
const profileDBModel = require('../db_models/jobseeker/jobseeker-profile.model');
const preferencesRoute = require('../jobseeker/jobseeker-preferences/routes/jobseeker-preferences.route');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  preferencesRoute(mockApp);
});

describe('preferencesValidation', () => {
  it('should validate user preferences', async () => {
    const user = {
      user_id: '123456',
      preferred_job_domain: [{ domain_name: 'IT' }],
      preferred_skill: [
        { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
        { preferred_skill_name: 'React', preferred_skill_proficiency: 'Advanced' }
      ],
      last_month_salary: '5000',
      preferred_work_location: [{ location: 'Remote' }],
    };

    const result = await validation.preferencesValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updatePreferencesValidation', () => {
  it('should validate user preferences', async () => {
    const user = {
      user_id: '123456',
      preferred_job_domain: [{ domain_name: 'IT' }],
      preferred_skill: [
        { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
        { preferred_skill_name: 'React', preferred_skill_proficiency: 'Advanced' }
      ],
      last_month_salary: '5000',
      preferred_work_location: [{ location: 'Remote' }],
    };

    const result = await validation.updatePreferencesValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getPreferencesValidation(user)).resolves.toEqual();
  });
});

//controllers

describe('preferences', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.preferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.preferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details', data: {} });
  });

  it('should handle successful preferences update and profile percentage calculation', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.preferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.preferences = jest.fn().mockResolvedValue({ statusCode: 200 });
    profileDBModel.profilePercentage = jest.fn().mockResolvedValue(/* mock response data */);

    await controller.preferences(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalled();
    expect(profileDBModel.profilePercentage).toHaveBeenCalledWith("123", "jobseeker");
  });

  it('should handle internal server error during preferences update', async () => {
    const req = { body: '123', query:'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.preferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.preferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.preferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getPreferences', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getPreferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.getPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details' });
  });

  it('should handle successful retrieval of preferences', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getPreferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.getPreferences = jest.fn().mockResolvedValue({ /* mock response data */ });

    await controller.getPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during preferences retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getPreferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.getPreferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updatePreferences', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: "123" };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details', data: {} });
  });

  it('should handle successful update of preferences', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.updatePreferences = jest.fn().mockResolvedValue({ /* mock response data */ });

    await controller.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during preferences update', async () => {
    const req = { body:'123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    preferencesDbController.updatePreferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});