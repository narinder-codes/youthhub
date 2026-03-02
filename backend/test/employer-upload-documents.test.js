const Joi = require('joi');
const validation = require('../employer/employer-upload-documents/validations/employer-upload-documents.validation');
const routes = require('../employer/employer-upload-documents/routes/employer-upload-documents.route');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn(),
  };
  routes(mockApp);
});

describe('Validation for user_id getEmployerUploadDocsValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerUploadDocsValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getVerificationStatusValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getVerificationStatusValidation(user)).resolves.toEqual();
  });
});

describe('employerUploadDocsValidation', () => {
  it('should validate employer document upload', async () => {
    const user = {
      user_id: '123456',
      originalname: 'document.pdf',
      mimetype: 'application/pdf',
      size: 1500000, // 1.5MB
    };

    const result = await validation.employerUploadDocsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should fail validation for exceeding maximum size', async () => {
    const user = {
      user_id: '123456',
      originalname: 'document.pdf',
      mimetype: 'application/pdf',
      size: 2500000, // 2.5MB
    };

    const result = await validation.employerUploadDocsValidation(user);

    expect(result.error).toBeDefined();
  });
});

describe('updateEmployerUploadDocsValidation', () => {
  it('should validate employer document upload', async () => {
    const user = {
      user_id: '123456',
      originalname: 'document.pdf',
      mimetype: 'application/pdf',
      size: 1500000, // 1.5MB
    };

    const result = await validation.updateEmployerUploadDocsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should fail validation for exceeding maximum size', async () => {
    const user = {
      user_id: '123456',
      originalname: 'document.pdf',
      mimetype: 'application/pdf',
      size: 2500000, // 2.5MB
    };

    const result = await validation.updateEmployerUploadDocsValidation(user);

    expect(result.error).toBeDefined();
  });
});