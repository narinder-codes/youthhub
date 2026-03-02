const NotificationsDBModel = require('../db_models/notifications/notifications.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
      getClient: jest.fn(),
    };
  });

describe('NotificationsDBModel', () => {
  describe('getnotificationDetails', () => {
    it('should retrieve notification details from the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rows: [{ notification_id: 1, message: 'Test notification' }] });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const user_id = 'mocked_user_id';
      const role = 'mocked_role';
      const channel = 'mocked_channel';

      const result = await NotificationsDBModel.getnotificationDetails(user_id, role, channel);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `select * from public.get_notifications_vw WHERE login_role = $1 and login_user_id = $2 and notification_channel = $3`,
        ['mocked_role', 'mocked_user_id', 'mocked_channel']
      );
      expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ notification_id: 1, message: 'Test notification' }] });
    });

    it('should return error when no notification details are found', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rows: [] });
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const user_id = 'non_existing_user_id';
        const role = 'mocked_role';
        const channel = 'mocked_channel';
  
        const result = await NotificationsDBModel.getnotificationDetails(user_id, role, channel);
  
        expect(result).toEqual({ "statusCode": 400, "message": "Notification details does not exist", "data": {} });
      });
  
      it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const user_id = 'mocked_user_id';
        const role = 'mocked_role';
        const channel = 'mocked_channel';
  
        try {
          await NotificationsDBModel.getnotificationDetails(user_id, role, channel);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  });

  describe('getNotificationsCountDetails', () => {
    it('should retrieve notification count details from the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rows: [{ count: 5 }] });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const user_id = 'mocked_user_id';
      const role = 'mocked_role';
      const channel = 'mocked_channel';

      const result = await NotificationsDBModel.getNotificationsCountDetails(user_id, role, channel);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `select * from public.get_notifications_dashboard_vw WHERE login_role= $1 and login_user_id = $2 and notification_channel = $3`,
        ['mocked_role', 'mocked_user_id', 'mocked_channel']
      );
      expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ count: 5 }] });
    });

    it('should return error when no notification count details are found', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rows: [] });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const user_id = 'non_existing_user_id';
      const role = 'mocked_role';
      const channel = 'mocked_channel';

      const result = await NotificationsDBModel.getNotificationsCountDetails(user_id, role, channel);

      expect(result).toEqual({ "statusCode": 400, "message": "Notification details does not exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
      const mockQuery = jest.fn().mockRejectedValue('mocked_error');
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const user_id = 'mocked_user_id';
      const role = 'mocked_role';
      const channel = 'mocked_channel';

      try {
        await NotificationsDBModel.getNotificationsCountDetails(user_id, role, channel);
      } catch (error) {
        expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
      }
    });

    // Add more test cases to cover other scenarios
  });

  describe('updateNotificationStatusDetails', () => {
    it('should update notification status in the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        notification_title: 'Test title',
        notification: 'Test notification',
        notification_status: 'read',
      };

      const result = await NotificationsDBModel.updateNotificationStatusDetails(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `call public.update_notification_status($1, $2, $3, $4, $5)`,
        ['UPDATE', 'mocked_user_id', 'Test title', 'Test notification', 'read']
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
            user_id: 'mocked_user_id',
            notification_title: 'Test title',
            notification: 'Test notification',
            notification_status: 'read',
          };
  
        try {
          await NotificationsDBModel.updateNotificationStatusDetails(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  });
});