const learnerController = require('../notifications/controller/notifications.controller');
const validation = require('../notifications/validations/notifications.validation');
const model = require('../db_models/notifications/notifications.model');
const apm = require('../middleware/apm');
const routes = require("../notifications/routes/notifications.routes");
const Joi = require('joi');
const notificationsDBModel = require('../db_models/notifications/notifications.model');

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

describe('Validation for user_id notificationValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.notificationValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id notificationsCountValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.notificationsCountValidation(user)).resolves.toEqual();
  });
});

describe('updateNotificationStatusValidation', () => {
  it('should validate updating notification status', async () => {
    const user = {
      user_id: '123456',
      notification_title: 'New Message',
      notification: 'You have a new message!',
      notification_status: 'Read'
    };

    const result = await validation.updateNotificationStatusValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});
//for controllers

describe('getNotifications', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.getNotifications(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should get notification details successfully', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.getnotificationDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.getNotifications(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.getnotificationDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.getNotifications(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getnotificationsCount', () => {
  it('should handle validation error', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationsCountValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.getnotificationsCount(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should get getnotificationsCount details successfully', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationsCountValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.getNotificationsCountDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.getnotificationsCount(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { user_id: 'userId' }, query: { role: 'userRole', channel: 'notificationChannel' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.notificationsCountValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.getNotificationsCountDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.getnotificationsCount(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateNotificationStatus', () => {
  it('should handle validation error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateNotificationStatusValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Validation error message' }] } });

    await learnerController.updateNotificationStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "Validation error message" });
  });

  it('should update notification status successfully', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateNotificationStatusValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.updateNotificationStatusDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await learnerController.updateNotificationStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateNotificationStatusValidation = jest.fn().mockResolvedValue({}); // No validation error
    notificationsDBModel.updateNotificationStatusDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await learnerController.updateNotificationStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});