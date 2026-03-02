const dbConnection = require('../db_models/db');
const AdminDBModel = require('../db_models/admin/admin.model'); // Replace with the actual path to AdminDBModel
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
  return {
    getClient: jest.fn(),
  };
});

describe('AdminDBModel', () => {
  describe('resetPasswordDetails', () => {
    it('should call getClient and query with the correct parameters', async () => {
      const mockQuery = jest.fn();
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        old_password: 'mocked_old_password',
        new_password: 'mocked_new_password',
      };

      await AdminDBModel.resetPasswordDetails(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        'call public.update_password($1, $2, $3, $4)',
        ['UPDATE', 'mocked_user_id', 'mocked_old_password', 'mocked_new_password']
      );
    });

    it('should handle and throw errors', async () => {
      const mockQuery = jest.fn().mockRejectedValue('mocked_error');
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        old_password: 'mocked_old_password',
        new_password: 'mocked_new_password',
      };

      try {
        await AdminDBModel.resetPasswordDetails(body);
      } catch (error) {
        expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
      }
    });
  });
});