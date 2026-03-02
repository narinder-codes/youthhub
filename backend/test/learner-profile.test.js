const learnerController = require('../learner/learner-profile/controller/learner-profile.controller');
const validation = require('../learner/learner-profile/validations/learner-profile.validation');
const model = require('../db_models/learner/learner-profile.model');
const apm = require('../middleware/apm');
const learnerRoutes = require("../learner/learner-profile/routes/learner-profile.route");
const Joi = require('joi');
// const app = require('../index');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
  };
  learnerRoutes(mockApp);
});


describe('updateLearnerProfileValidation', () => {
  it('should validate updating learner profile with all details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      primary_phone_number: '123-456-7890',
      email_id: 'john.doe@example.com',
      gender: 'Male',
      education_level: 'Bachelor\'s Degree',
      experience: '5 years'
    };

    const result = await validation.updateLearnerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate updating learner profile without optional details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'Jane Smith',
      primary_phone_number: null,
      gender: 'Female',
      education_level: 'Master\'s Degree',
      experience: '3 years'
    };

    const result = await validation.updateLearnerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id getLearnerProfileValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getLearnerProfileValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getLearnerProfileCompletionValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getLearnerProfileCompletionValidation(user)).resolves.toEqual();
  });
});

describe('saveLearnerProfileValidation', () => {
  it('should validate saving learner profile with all details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      primary_phone_number: '123-456-7890',
      email_id: 'john.doe@example.com',
      gender: 'Male',
      education_level: 'Bachelor\'s Degree',
      experience: '5 years'
    };

    const result = await validation.saveLearnerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate saving learner profile without optional details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'Jane Smith',
      primary_phone_number: null,
      gender: 'Female',
      education_level: 'Master\'s Degree',
      experience: '3 years'
    };

    const result = await validation.saveLearnerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('saveLearnerProfile', () => {
  it('should save learner profile and return success response', async () => {
    const req = {
      body: {
        // provide the necessary body data for the test
      },
      query: {
        // provide the necessary query parameters for the test
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation, learnerController, learnerProfileDbController
    validation.saveLearnerProfileValidation = jest.fn().mockReturnValue({ error: null });
    model.saveLearnerProfileDetails = jest.fn().mockReturnValue({ statusCode: 200, data: {} });
    model.learnerProfilePercentage = jest.fn();

    await learnerController.saveLearnerProfile(req, res);

    expect(validation.saveLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(model.saveLearnerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(model.learnerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, data: {} });
  });

  it('should handle validation error and return 400 status code', async () => {
    const req = {
      body: {
        // provide invalid body data for triggering validation error
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation
    validation.saveLearnerProfileValidation = jest.fn().mockReturnValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.saveLearnerProfile(req, res);

    expect(validation.saveLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Validation error message' });
  });

  it('should handle error and return appropriate status code', async () => {
    const req = {
      body: {
        // provide valid body data for triggering an error in learnerController.saveLearnerProfileDetails
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation, learnerController
    validation.saveLearnerProfileValidation = jest.fn().mockReturnValue({ error: null });
    model.saveLearnerProfileDetails = jest.fn().mockImplementation(() => { throw new Error('Some error message'); });

    await learnerController.saveLearnerProfile(req, res);

    expect(validation.saveLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(model.saveLearnerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, err: 'Some error message' });
  });
});

describe('updateLearnerProfile', () => {
  it('should update learner profile and return success response', async () => {
    const req = {
      body: {
        // provide the necessary body data for the test
      },
      query: {
        // provide the necessary query parameters for the test
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation, learnerController, learnerProfileDbController
    validation.updateLearnerProfileValidation = jest.fn().mockReturnValue({ error: null });
    model.updateLearnerProfileDetails = jest.fn().mockReturnValue({ statusCode: 200, data: {} });
    model.learnerProfilePercentage = jest.fn();

    await learnerController.updateLearnerProfile(req, res);

    expect(validation.updateLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(model.updateLearnerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(model.learnerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, data: {} });
  });

  it('should handle validation error and return 400 status code', async () => {
    const req = {
      body: {
        // provide invalid body data for triggering validation error
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation
    validation.updateLearnerProfileValidation = jest.fn().mockReturnValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.updateLearnerProfile(req, res);

    expect(validation.updateLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Validation error message' });
  });

  it('should handle error and return appropriate status code', async () => {
    const req = {
      body: {
        // provide valid body data for triggering an error in learnerController.updateLearnerProfileDetails
      }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn()
    };

    // Mock the dependencies like validation, learnerController
    validation.updateLearnerProfileValidation = jest.fn().mockReturnValue({ error: null });
    model.updateLearnerProfileDetails = jest.fn().mockImplementation(() => { throw new Error('Some error message'); });

    await learnerController.updateLearnerProfile(req, res);

    expect(validation.updateLearnerProfileValidation).toHaveBeenCalledWith(req.body);
    expect(model.updateLearnerProfileDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, err: 'Some error message' });
  });
});

describe('getLearnerProfile', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.getLearnerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should get learner profile successfully', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.getLearnerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerProfileDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.getLearnerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getLearnerProfileCompletion', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileCompletionValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.getLearnerProfileCompletion(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should get learner profile completion details successfully', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileCompletionValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerProfileCompletionDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.getLearnerProfileCompletion(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerProfileCompletionValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerProfileCompletionDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.getLearnerProfileCompletion(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('learnerProfileCompletion', () => {
  it('should get learner profile completion percentage successfully', async () => {
    const req = { body: '123', query: { status: 'SSO' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    model.learnerProfilePercentage = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.learnerProfileCompletion(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: '123', query: { status: 'SSO' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    model.learnerProfilePercentage = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.learnerProfileCompletion(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});