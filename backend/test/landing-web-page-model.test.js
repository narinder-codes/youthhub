const dbConnection = require('../db_models/db');
const landingWebPageDBModel = require('../db_models/web-page/landing-web-page.model'); // Replace with the actual path to AppVersionDBModel
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
      getClient: jest.fn(),
    };
  });

describe('landingWebPageDBModel', () => {
    describe('getPartnerDetails', () => {
      it('should retrieve partner details from the database', async () => {
        const mockResult = { rows: [{ partner_name: 'Partner A', location: 'City A' }] };
        const mockQuery = jest.fn().mockReturnValue(mockResult);
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const result = await landingWebPageDBModel.getPartnerDetails();
  
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(`select * from public.get_partner_vw;`);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ partner_name: 'Partner A', location: 'City A' }] });
      });
  
      it('should return error when no partner details are found', async () => {
        const mockResult = { rows: [] };
        const mockQuery = jest.fn().mockReturnValue(mockResult);
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const result = await landingWebPageDBModel.getPartnerDetails();
  
        expect(result).toEqual({ "statusCode": 400, "message": "Partner details does not exist", "data": {} });
      });
  
      it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        try {
          await landingWebPageDBModel.getPartnerDetails();
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  
      // Add more test cases to cover other scenarios
    });
  
    describe('getFeedbackDetails', () => {
      it('should retrieve feedback details from the database', async () => {
        const mockResult = { rows: [{ user_name: 'User A', feedback: 'Great app!' }] };
        const mockQuery = jest.fn().mockReturnValue(mockResult);
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const result = await landingWebPageDBModel.getFeedbackDetails();
  
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(`select * from public.get_feedback_vw;`);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ user_name: 'User A', feedback: 'Great app!' }] });
      });
  
      it('should return error when no feedback details are found', async () => {
        const mockResult = { rows: [] };
        const mockQuery = jest.fn().mockReturnValue(mockResult);
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const result = await landingWebPageDBModel.getFeedbackDetails();
  
        expect(result).toEqual({ "statusCode": 400, "message": "User details does not exist", "data": {} });
      });
  
      it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        try {
          await landingWebPageDBModel.getFeedbackDetails();
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  
      // Add more test cases to cover other scenarios
    });
  });