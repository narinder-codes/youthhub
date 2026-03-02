
const preferences = require('../learner/upskilling-preferences/controller/upskilling-preferences.controller');
const validation = require('../learner/upskilling-preferences/validations/upskilling-preferences.validation');
const model = require('../db_models/learner/upskilling-preferences.model');
const apm = require('../middleware/apm');
const preferencesRoutes = require("../learner/upskilling-preferences/routes/upskilling-preferences.route");
const Joi = require('joi');
const learnerProfileDBController = require('../db_models/learner/learner-profile.model');

//test case for routes
let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
  };
  preferencesRoutes(mockApp);
});

//test cases for validation

describe('Validation for user_id getLearnerPreferencesValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getLearnerPreferencesValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getLearnerbookmarkCoursesValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getLearnerbookmarkCoursesValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getLearnerCourseRegistrationValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getLearnerCourseRegistrationValidation(user)).resolves.toEqual();
  });
});

describe('getPreferencesValidation', () => {
  it('should validate user preferences', async () => {
    const user = {
      user_id: '123456',
      current_field_of_work: 'Software Development',
      learning_goal: 'Mastering Python programming language'
    };

    const result = await validation.getPreferencesValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('upskilingPreferencesValidation', () => {
  it('should validate upskilling preferences', async () => {
    const user = {
      user_id: '123456',
      lrn_area_of_interest: [
        { area_of_interest: 'Web Development' },
        { area_of_interest: 'Data Science' }
      ],
      lrn_ongoing_education: 'Yes',
      lrn_current_field_of_work: 'Software Engineering'
    };

    const result = await validation.upskilingPreferencesValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updatePreferencesValidation', () => {
  it('should validate upskilling preferences', async () => {
    const user = {
      user_id: '123456',
      lrn_area_of_interest: [
        { area_of_interest: 'Web Development' },
        { area_of_interest: 'Data Science' }
      ],
      lrn_ongoing_education: 'Yes',
      lrn_current_field_of_work: 'Software Engineering'
    };

    const result = await validation.updatePreferencesValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('courseBookmarkDetailsValidation', () => {
  it('should validate course bookmark details', async () => {
    const user = {
      user_id: '123456',
      bookmark_course_id_1: '101',
      bookmark_course_partner_name_1: 'ABC University',
      bookmark_course_id_2: '202',
      bookmark_course_partner_name_2: 'DEF College'
    };

    const result = await validation.courseBookmarkDetailsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateCourseBookmarkDetailsValidation', () => {
  it('should validate course bookmark details', async () => {
    const user = {
      user_id: '123456',
      bookmark_course_id_1: '101',
      bookmark_course_partner_name_1: 'ABC University',
      bookmark_course_id_2: '202',
      bookmark_course_partner_name_2: 'DEF College'
    };

    const result = await validation.updateCourseBookmarkDetailsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('upskillingPreferences', () => {
  it('should handle validation error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.upskilingPreferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.upskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should process upskilling preferences and learner profile percentage successfully', async () => {
    const req = { body: { /* request body */ }, query: { /* query parameters */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.upskilingPreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.upskilingPreferences = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });
    learnerProfileDBController.learnerProfilePercentage = jest.fn().mockResolvedValue(/* mock response for learnerProfilePercentage */);

    await preferences.upskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
    expect(learnerProfileDBController.learnerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ }, query: { /* query parameters */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.upskilingPreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.upskilingPreferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.upskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updatePreferences', () => {
  it('should handle validation error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should update learning preferences successfully', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.updateLearningPreferences = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updatePreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.updateLearningPreferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.updatePreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getUpskillingPreferences', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerPreferencesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.getUpskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message", "data": {} });
  });

  it('should get learner preferences successfully', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerPreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerPreferences = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.getUpskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerPreferencesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerPreferences = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.getUpskillingPreferences(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getLearnerbookmarkCourses', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerbookmarkCoursesValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.getLearnerbookmarkCourses(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message", "data": {} });
  });

  it('should get learner bookmarked courses successfully', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerbookmarkCoursesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerbookmarkCourses = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.getLearnerbookmarkCourses(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerbookmarkCoursesValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerbookmarkCourses = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.getLearnerbookmarkCourses(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getLearnerCourseRegistration', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' }, query: { course_completion_status: 'completed' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerCourseRegistrationValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.getLearnerCourseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message", "data": {} });
  });

  it('should get learner course registration successfully', async () => {
    const req = { body: { user_id: '123' }, query: { course_completion_status: 'completed' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerCourseRegistrationValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerCourseRegistration = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.getLearnerCourseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' }, query: { course_completion_status: 'completed' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getLearnerCourseRegistrationValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getLearnerCourseRegistration = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.getLearnerCourseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('courseBookmarkDetails', () => {
  it('should handle validation error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseBookmarkDetailsValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.courseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message", "data": {} });
  });

  it('should get course bookmark details successfully', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseBookmarkDetailsValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseBookmarkDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.courseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseBookmarkDetailsValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseBookmarkDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await preferences.courseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateCourseBookmarkDetails', () => {
  it('should handle validation error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateCourseBookmarkDetailsValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await preferences.updateCourseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message", "data": {} });
  });

  it('should update course bookmark details successfully', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateCourseBookmarkDetailsValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.updateCourseBookmarkDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await preferences.updateCourseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateCourseBookmarkDetailsValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.updateCourseBookmarkDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn();  // Mock the apm.captureError method

    await preferences.updateCourseBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});