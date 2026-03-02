const Joi = require('joi');
const validation = require('../jobseeker/job-views/validations/job-views.validation');
const jobViewDbController = require('../db_models/jobseeker/job-views.model');
const getJobsByJobId = require('../db_models/jobseeker/jobs.model');
const apm = require('../middleware/apm')
const controller = require('../jobseeker/job-views/controller/job-views.controller');
const jobRoutes = require('../jobseeker/job-views/routes/job-views.route');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  jobRoutes(mockApp);
});
describe('jobViewValidation', () => {
  it('should validate job view', async () => {
    const user = {
      user_id: '123456',
      job_id: ['7890', '7891'],
      employer_id: '5678',
    };

    const result = await validation.jobViewValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('getJobViewValidation', () => {
  it('should validate job view', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
    };

    const result = await validation.getJobViewValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateJobViewValidation', () => {
  it('should validate job view update', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      employer_id: '5678',
    };

    const result = await validation.updateJobViewValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('jobView', () => {
  it('should handle viewing a job and return the response', async () => {
    const req = { body: { user_id: '123456', job_id: 'job123', employer_id: 'employer_id' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockResult = { statusCode: 200, data: [{ job_source: 'employer_id' }] }; // Mock the result from getJobsByJobId

    getJobsByJobId.getJobsByJobId = jest.fn().mockResolvedValue(mockResult);
    validation.jobViewValidation = jest.fn().mockResolvedValue({ error: null }); // Mock the validation result
    jobViewDbController.jobViewDetails = jest.fn().mockResolvedValue({ /* mock response data */ });

    await controller.jobView(req, res);

    expect(getJobsByJobId.getJobsByJobId).toHaveBeenCalledWith({ user_id: '123456', job_id: 'job123', employer_id: 'employer_id' });
    expect(validation.jobViewValidation).toHaveBeenCalledWith({ user_id: '123456', job_id: 'job123', employer_id: 'employer_id' });
    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle job not found and return appropriate message', async () => {
    const req = { body: { user_id: '123456', job_id: 'job123', employer_id: 'employer123' } };
    const res = {
      send: jest.fn(),
    };
    const mockResult = { statusCode: 400 }; // Mock the result from getJobsByJobId

    getJobsByJobId.getJobsByJobId = jest.fn().mockResolvedValue(mockResult);

    await controller.jobView(req, res);

    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'JobId is not present in DB' });
  });

  it('should handle validation error and return the error message', async () => {
    const req = { body: { user_id: '123456', job_id: 'job123', employer_id: 'employer123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockResult = { statusCode: 200, data: [{ job_source: 'employer_id' }] }; // Mock the result from getJobsByJobId
    const mockValidationResult = { error: { details: [{ message: 'Invalid job data' }] }}; // Mock the validation error result

    getJobsByJobId.getJobsByJobId = jest.fn().mockResolvedValue(mockResult);
    validation.jobViewValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobView(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid job data' });
  });

  it('should handle internal server error during job viewing', async () => {
    const req = { body:{ user_id: '123456', job_id: 'job123', employer_id: 'employer123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    getJobsByJobId.getJobsByJobId = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobView(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});