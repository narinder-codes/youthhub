const learnerCertificationController = require('../learner/leraner-certification/controller/learner-certification.controller');
const validation = require('../learner/leraner-certification/validations/learner-cerification.validation');
const model = require('../db_models/learner/leraner-certification.model');
const apm = require('../middleware/apm');
const learnerCertificationRoutes = require("../learner/leraner-certification/routes/leraner-certification.route");
const Joi = require('joi');
// const app = require('../index');

let mockApp;
beforeEach(() => {
  mockApp = {
    get: jest.fn(),
    post: jest.fn(),
  };
  learnerCertificationRoutes(mockApp);
});
//for validation

describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getCertificationValidation(user)).resolves.toEqual();
  });
});

describe('courseRegistartionValidation', () => {
  it('should validate course registration with all details', async () => {
    const user = {
      user_id: '123456',
      course_id: '789',
      course_partner_name: 'ABC University',
      course_name: 'Computer Science 101',
      course_completion_status: 'Completed'
    };

    const result = await validation.courseRegistartionValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate course registration with optional details', async () => {
    const user = {
      user_id: '123456',
      course_id: '789',
      course_partner_name: 'ABC University',
      course_name: 'Computer Science 101',
      course_completion_status: 'In Progress',
      course_subpartner_name: 'XYZ Academy',
      course_certificate_link: 'https://example.com/certificate',
      course_certified_date: '2023-01-01'
    };

    const result = await validation.courseRegistartionValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('courseFeedbackValidation', () => {
  it('should validate course feedback', async () => {
    const user = {
      user_id: '123456',
      course_id: '789',
      course_partner_name: 'ABC University',
      course_name: 'Computer Science 101',
      course_rating: '5',
      course_subpartner_name: 'XYZ Academy',
      course_feedback_comments: 'Great course, learned a lot!'
    };

    const result = await validation.courseFeedbackValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('getCertificate', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getCertificationValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerCertificationController.getCertificate(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should get certificate details successfully', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getCertificationValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getCertificateDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerCertificationController.getCertificate(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getCertificationValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.getCertificateDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerCertificationController.getCertificate(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('courseRegistration', () => {
  it('should handle validation error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseRegistartionValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerCertificationController.courseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should register for a course successfully', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseRegistartionValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseRegistrationDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerCertificationController.courseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseRegistartionValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseRegistrationDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerCertificationController.courseRegistration(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('courseFeedback', () => {
  it('should handle validation error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseFeedbackValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerCertificationController.courseFeedback(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should submit course feedback successfully', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseFeedbackValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseFeedbackDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerCertificationController.courseFeedback(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.courseFeedbackValidation = jest.fn().mockResolvedValue({}); // No validation error
    model.courseFeedbackDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerCertificationController.courseFeedback(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});