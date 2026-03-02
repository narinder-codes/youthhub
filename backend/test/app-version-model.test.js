const dbConnection = require('../db_models/db');
const AppVersionDBModel = require('../db_models/app-version/app-version.model'); // Replace with the actual path to AppVersionDBModel
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
  return {
    getClient: jest.fn(),
  };
});

describe('AppVersionDBModel', () => {
  describe('updateAppVersionDetails', () => {
    it('should call getClient and query with the correct parameters for update', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        login_id: 'mocked_login_id',
        role: 'mocked_role',
        app_version: 'mocked_app_version',
      };

      const result = await AppVersionDBModel.updateAppVersionDetails(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        'call public.update_user_app_version($1, $2, $3, $4)',
        ['mocked_role', 'mocked_login_id', 'mocked_user_id', 'mocked_app_version']
      );
      expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });

    it('should return error if rowCount is 0 for update', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 0 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        login_id: 'mocked_login_id',
        role: 'mocked_role',
        app_version: 'mocked_app_version',
      };

      const result = await AppVersionDBModel.updateAppVersionDetails(body);

      expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });

    it('should handle and throw errors for update', async () => {
      const mockQuery = jest.fn().mockRejectedValue('mocked_error');
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        login_id: 'mocked_login_id',
        role: 'mocked_role',
        app_version: 'mocked_app_version',
      };

      try {
        await AppVersionDBModel.updateAppVersionDetails(body);
      } catch (error) {
        expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
      }
    });
  });

  // Similar test cases for loadAppVersionDetails and getAppVersionDetails
});

describe('AppVersionDBModel', () => {
    describe('getAppVersionDetails', () => {
        it('should retrieve app version details from the database', async () => {
            const mockResult = { rows: [{ version: '1.0.0', release_date: '2022-01-01' }] };
            const mockQuery = jest.fn().mockReturnValue(mockResult);
            const mockClient = {
              query: mockQuery,
            };
            dbConnection.getClient.mockReturnValue(mockClient);
      
            const result = await AppVersionDBModel.getAppVersionDetails();
      
            expect(dbConnection.getClient).toHaveBeenCalled();
            expect(mockQuery).toHaveBeenCalledWith(`select * from public.get_youthhub_app_versions_vw;`);
            expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ version: '1.0.0', release_date: '2022-01-01' }] });
          });
  
      it('should return error if no rows are returned for select', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rows: [] });
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const user_id = 'mocked_user_id';
  
        const result = await AppVersionDBModel.getAppVersionDetails(user_id);
  
        expect(result).toEqual({ "statusCode": 400, "message": "App version details does not exist", "data": {} });
      });
  
      it('should handle and throw errors for select', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const user_id = 'mocked_user_id';
  
        try {
          await AppVersionDBModel.getAppVersionDetails(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
    });
  });

  describe('AppVersionDBModel', () => {
    describe('loadAppVersionDetails', () => {
      it('should call getClient and query with the correct parameters for insert', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
          user_id: 'mocked_user_id',
          app_version: 'mocked_app_version',
          release_date: 'mocked_release_date',
          critical_release: 'mocked_critical_release',
          release_comments: 'mocked_release_comments',
        };
  
        const result = await AppVersionDBModel.loadAppVersionDetails(body);
  
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
          'call public.create_youthhub_app_versions($1, $2, $3, $4, $5, $6)',
          ['INSERT', 'mocked_user_id', 'mocked_app_version', 'mocked_release_date', 'mocked_critical_release', 'mocked_release_comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "Version added", "data": {} });
      });
  
      it('should return error if rowCount is 0 for insert', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 0 });
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
          user_id: 'mocked_user_id',
          app_version: 'mocked_app_version',
          release_date: 'mocked_release_date',
          critical_release: 'mocked_critical_release',
          release_comments: 'mocked_release_comments',
        };
  
        const result = await AppVersionDBModel.loadAppVersionDetails(body);
  
        expect(result).toEqual({ "statusCode": 400, "message": "User details does not exist in DB", "data": {} });
      });
  
      it('should handle and throw errors for insert', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
          user_id: 'mocked_user_id',
          app_version: 'mocked_app_version',
          release_date: 'mocked_release_date',
          critical_release: 'mocked_critical_release',
          release_comments: 'mocked_release_comments',
        };
  
        try {
          await AppVersionDBModel.loadAppVersionDetails(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
    });
  });