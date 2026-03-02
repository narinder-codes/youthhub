const additionalInfoDbController = require('../db_models/jobseeker/additional-info.model');
const dbConnection = require('../db_models/db');
const additionalInfoSchema = require("../db_models/jobseeker/schema");
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('additionalInfo', () => {
    it('should update notification status in the database', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            preffered_industries: ['industry1', 'industry2', 'industry3'],
            preferred_job_type: 'full-time',
            preferred_mode_of_work: 'remote',
            preffered_work_time: '9am-5pm',
            additional_link: 'sample_link'
        };

        const result = await additionalInfoDbController.additionalInfo(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_additional_info($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            ['INSERT', 'sample_user_id', 'industry1', 'industry2', 'industry3', 'full-time', 'remote', '9am-5pm', 'sample_link']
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
            user_id: 'sample_user_id',
            preffered_industries: ['industry1', 'industry2', 'industry3'],
            preferred_job_type: 'full-time',
            preferred_mode_of_work: 'remote',
            preffered_work_time: '9am-5pm',
            additional_link: 'sample_link'
        };

        try {
            await additionalInfoDbController.additionalInfo(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('getAdditionalInfo', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                "additional_link": undefined,
                "preferred_job_type": undefined,
                "preferred_mode_of_work": undefined,
                "preffered_industries": [
                    undefined,
                    undefined,
                    undefined
                ],
                "preffered_work_time": undefined,
                "user_id": undefined,
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await additionalInfoDbController.getAdditionalInfo(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await additionalInfoDbController.getAdditionalInfo(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1`,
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
            await additionalInfoDbController.getAdditionalInfo(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateAdditionalInfo', () => {
    it('should update notification status in the database', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            preffered_industries: ['industry1', 'industry2', 'industry3'],
            preferred_job_type: 'full-time',
            preferred_mode_of_work: 'remote',
            preffered_work_time: '9am-5pm',
            additional_link: 'sample_link'
        };

        const result = await additionalInfoDbController.updateAdditionalInfo(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_additional_info($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            ['UPDATE', 'sample_user_id', 'industry1', 'industry2', 'industry3', 'full-time', 'remote', '9am-5pm', 'sample_link']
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
            user_id: 'sample_user_id',
            preffered_industries: ['industry1', 'industry2', 'industry3'],
            preferred_job_type: 'full-time',
            preferred_mode_of_work: 'remote',
            preffered_work_time: '9am-5pm',
            additional_link: 'sample_link'
        };

        try {
            await additionalInfoDbController.updateAdditionalInfo(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

    it('should return error when user details do not exist in the DB', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 0 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'non_existing_user_id',
            preffered_industries: ['industry1', 'industry2', 'industry3'],
            preferred_job_type: 'full-time',
            preferred_mode_of_work: 'remote',
            preffered_work_time: '9am-5pm',
            additional_link: 'sample_link'
        };

        const result = await additionalInfoDbController.updateAdditionalInfo(body);

        expect(result).toEqual({ "statusCode": 400, "message": "User details do not exist in DB", "data": {} });
    });

});