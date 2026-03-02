const Joi = require('joi');
const validation = require('../email/validations/email.validation');

describe('sendEmailValidation', () => {
    it('should validate email details', async () => {
      const user = {
        user_id: '123456',
        email: 'test@example.com',
        content: {
          subject: 'Test Email',
          body: 'This is a test email content.'
        }
      };
  
      const result = await validation.sendEmailValidation(user);
  
      expect(result.error).toBeUndefined();
      expect(result.value).toEqual(user);
    });
  });