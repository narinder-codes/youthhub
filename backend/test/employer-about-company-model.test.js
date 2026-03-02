const employerController = require('../db_models/employer/employer-about-company.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
      getClient: jest.fn(),
    };
  });

describe('employerController', () => {
    it('should update notification status in the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        employer_account_login_id : 'mocked_user_id',
        employer_domain_name: 'example.com',
        employer_no_of_employees: '100',
        employer_company_category: 'Category A',
        employer_yearly_turn_over: '1M',
        employer_company_website: 'example.com',
        employer_company_facebook_link: 'facebook.com/example',
        employer_company_lnkedin_link: 'linkedin.com/example',
        employer_company_twitter_link: 'twitter.com/example'
      };

      const result = await employerController.employerAboutCompany(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `call public.create_update_employer_about_company($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        ['INSERT', 'mocked_user_id', 'mocked_user_id', 'example.com', '100', 'Category A', '1M', 'example.com', 'facebook.com/example', 'linkedin.com/example', 'twitter.com/example']
      );
      expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });

    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
            user_id: 'user_id_example',
            employer_account_login_id : 'mocked_user_id',
            employer_domain_name: 'example.com',
            employer_no_of_employees: 100,
            employer_company_category: 'Category A',
            employer_yearly_turn_over: '1M',
            employer_company_website: 'example.com',
            employer_company_facebook_link: 'facebook.com/example',
            employer_company_lnkedin_link: 'linkedin.com/example',
            employer_company_twitter_link: 'twitter.com/example'
          };
  
        try {
          await employerController.employerAboutCompany(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  });

  describe('getEmployerAboutCompany', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerController.getEmployerAboutCompany(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_about_company_vw WHERE employer_account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerController.getEmployerAboutCompany(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_about_company_vw WHERE employer_account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';        
        try {
          await employerController.getEmployerAboutCompany(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});

describe('updateEmployerAboutCompany', () => {
    it('should update notification status in the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        employer_account_login_id : 'mocked_user_id',
        employer_domain_name: 'example.com',
        employer_no_of_employees: '100',
        employer_company_category: 'Category A',
        employer_yearly_turn_over: '1M',
        employer_company_website: 'example.com',
        employer_company_facebook_link: 'facebook.com/example',
        employer_company_lnkedin_link: 'linkedin.com/example',
        employer_company_twitter_link: 'twitter.com/example'
      };

      const result = await employerController.updateEmployerAboutCompany(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `call public.create_update_employer_about_company($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        ['UPDATE', 'mocked_user_id', 'mocked_user_id', 'example.com', '100', 'Category A', '1M', 'example.com', 'facebook.com/example', 'linkedin.com/example', 'twitter.com/example']
      );
      expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });

    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
            user_id: 'user_id_example',
            employer_account_login_id : 'mocked_user_id',
            employer_domain_name: 'example.com',
            employer_no_of_employees: 100,
            employer_company_category: 'Category A',
            employer_yearly_turn_over: '1M',
            employer_company_website: 'example.com',
            employer_company_facebook_link: 'facebook.com/example',
            employer_company_lnkedin_link: 'linkedin.com/example',
            employer_company_twitter_link: 'twitter.com/example'
          };
  
        try {
          await employerController.updateEmployerAboutCompany(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  });