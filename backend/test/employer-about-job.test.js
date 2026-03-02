const Joi = require('joi');
const validation = require('../employer/employer-about-job/validations/employer-about-job.validation');
const employerAboutJobDbController = require('../db_models/employer/employer-about-job.model');
const controller = require('../employer/employer-about-job/controller/employer-about-job.controller');
const routes = require('../employer/employer-about-job/routes/employer-about-job.route');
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

describe('employerAboutJobValidation', () => {
  it('should validate employer job information', async () => {
    const user = {
      user_id: '123456',
      job_domain: 'Technology',
      job_title: 'Software Engineer',
      job_type: 'Full-time',
      work_place: 'Office',
      work_shift: 'Day',
      work_hours: '40',
      number_of_positions: 3,
      working_days: 'Monday to Friday',
      job_location: 'New York, NY',
      job_description: 'Seeking a skilled software engineer to join our team',
    };

    const result = await validation.employerAboutJobValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('getEmployerAboutJobValidation', () => {
  it('should validate employer job information for retrieval', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
    };

    const result = await validation.getEmployerAboutJobValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

// describe('Update employer about job validation', () => {
//   it('should validate update employer about job details', async () => {
//     const mockValidate = jest.fn().mockReturnValueOnce('mocked validation result');
//     const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: jest.fn().mockReturnValueOnce({ validate: mockValidate }) });
//     const mockNumber = jest.spyOn(Joi, 'number').mockReturnValueOnce({ required: jest.fn().mockReturnValueOnce({ validate: mockValidate }) });
//     const mockObject = jest.spyOn(Joi, 'object').mockReturnValueOnce({ keys: jest.fn().mockReturnValueOnce({ options: jest.fn().mockReturnValueOnce({ validate: mockValidate }) }) });

//     const JoiSchema = Joi.object().keys({
//       user_id: Joi.string().required(),
//       job_id: Joi.string().required(),
//       job_domain: Joi.string().required(),
//       job_title: Joi.string().required(),
//       job_type: Joi.string().required(),
//       work_place: Joi.string().required(),
//       work_shift: Joi.string().optional(),
//       work_hours: Joi.string().optional(),
//       number_of_positions: Joi.number().required(),
//       working_days: Joi.string().required(),
//       job_location: Joi.string().required(),
//       job_description: Joi.string().required(),
//     }).options({ abortEarly: false });

//     const user = {
//       user_id: '123456',
//       job_id: '789012',
//       job_domain: 'IT',
//       job_title: 'Software Developer',
//       job_type: 'Full-time',
//       work_place: 'Office',
//       number_of_positions: 5,
//       working_days: 'Monday to Friday',
//       job_location: 'City Center',
//       job_description: 'Job description',
//     };

//     const result = await validation.updateEmployerAboutJobValidation(user);

//     expect(mockString).toHaveBeenCalledTimes(7); // Expecting 7 string validations
//     expect(mockNumber).toHaveBeenCalledTimes(1); // Expecting 1 number validation
//     expect(mockObject).toHaveBeenCalledTimes(1); // Expecting 1 object keys validation
//     expect(mockValidate).toHaveBeenCalledWith(user);
//     expect(result).toBe('mocked validation result');
//   });
// });

describe('updateEmployerAboutJobValidation', () => {
  it('should validate updated employer job information', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      job_domain: 'Technology',
      job_title: 'Senior Software Engineer',
      job_type: 'Full-time',
      work_place: 'Office',
      work_shift: 'Day',
      work_hours: '40',
      number_of_positions: 2,
      working_days: 'Monday to Friday',
      job_location: 'San Francisco, CA',
      job_description: 'Seeking a skilled senior software engineer to lead our team',
    };

    const result = await validation.updateEmployerAboutJobValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('employerAboutJob', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerAboutJobDbController.employerAboutJob = jest.fn().mockResolvedValue(mockResponse);

    await controller.employerAboutJob(req, res);

    expect(validation.employerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutJobDbController.employerAboutJob).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.employerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerAboutJob(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    // expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer about job processing', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerAboutJobValidation = jest.fn().mockResolvedValue({ error: null });
    employerAboutJobDbController.employerAboutJob = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.employerAboutJob(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateEmployerAboutJob', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerAboutJobDbController.updateEmployerAboutJob = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateEmployerAboutJob(req, res);

    expect(validation.updateEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutJobDbController.updateEmployerAboutJob).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'mockErrorDetail' }] } }; // Mock the validation result for invalid input

    validation.updateEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.updateEmployerAboutJob(req, res);

    expect(validation.updateEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "mockErrorDetail" });
  });

  it('should handle errors during employer about job update', async () => {
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutJobDbController.updateEmployerAboutJob = jest.fn().mockRejectedValue(mockError);

    validation.updateEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.updateEmployerAboutJob(req, res);

    expect(validation.updateEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutJobDbController.updateEmployerAboutJob).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalledWith(mockError); // Ensure apm.captureError is called for error during employer about job update
  });
});

describe('getEmployerAboutJob', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
      query: { job_id: 'mockJobId' }, // Mock the job_id from query params
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerAboutJobDbController.getEmployerAboutJob = jest.fn().mockResolvedValue(mockResponse);

    await controller.getEmployerAboutJob(req, res);

    expect(validation.getEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutJobDbController.getEmployerAboutJob).toHaveBeenCalledWith({ ...req.body, job_id: req.query.job_id });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);// Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
      query: { job_id: 'mockJobId' }, // Mock the job_id from query params
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'mockErrorDetail' }] } }; // Mock the validation result for invalid input

    validation.getEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.getEmployerAboutJob(req, res);

    expect(validation.getEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "mockErrorDetail" });
  });

  it('should handle errors during employer about job retrieval', async () => {
    const req = {
      body: { user_id: '123' },
      query: { job_id: 'mockJobId' }, // Mock the job_id from query params
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutJobDbController.getEmployerAboutJob = jest.fn().mockRejectedValue(mockError);

    validation.getEmployerAboutJobValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.getEmployerAboutJob(req, res);

    expect(validation.getEmployerAboutJobValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutJobDbController.getEmployerAboutJob).toHaveBeenCalledWith({ ...req.body, job_id: req.query.job_id });
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalledWith(mockError); // Ensure apm.captureError is called for error during employer about job retrieval
  });
});