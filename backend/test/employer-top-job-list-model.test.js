const employerTopJobListDbController = require('../db_models/employer/employer-top-job-list.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('getEmployerTopJobListDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerTopJobListDbController.getEmployerTopJobListDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select employer_id, job_id, job_title, location, no_of_positions,
            no_of_applications,
            total_views,total_hires
            from public.get_employer_dashboard_count_details_by_job_vw
            where employer_id = $1
            limit 5`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerTopJobListDbController.getEmployerTopJobListDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select employer_id, job_id, job_title, location, no_of_positions,
            no_of_applications,
            total_views,total_hires
            from public.get_employer_dashboard_count_details_by_job_vw
            where employer_id = $1
            limit 5`,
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
          await employerTopJobListDbController.getEmployerTopJobListDetails(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});

describe('getEmployerCandidateListDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // const user_id = 'user_id_example';
        const result = await employerTopJobListDbController.getEmployerCandidateListDetails();

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_applicants_vw limit 10;`
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerTopJobListDbController.getEmployerCandidateListDetails();

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_applicants_vw limit 10;`
        );
        expect(result).toEqual({ "statusCode": 400, "message": "User details does not exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';        
        try {
          await employerTopJobListDbController.getEmployerCandidateListDetails();
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});