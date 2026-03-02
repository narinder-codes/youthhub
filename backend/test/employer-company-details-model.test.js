const employerCompanyDetails = require('../db_models/employer/employer-company-details.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('employerCompanyDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example', location: 'Example' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerCompanyDetails.getEmployerCompanyDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerCompanyDetails.getEmployerCompanyDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1`,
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
            await employerCompanyDetails.getEmployerCompanyDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('updateEmployerCompanyDetails', () => {
    it('should update employer company details', async () => {
        dbConnection.getClient().query.mockResolvedValueOnce();

        const body = {
            user_id: 'mockUserId',
            employer_company_name: 'newCompanyName',
            employer_company_phone_number: 'newCompanyPhone',
            employer_company_email_id: 'newCompanyEmail',
            employer_office_address: 'newOfficeAddress',
            employer_company_pan_number: 'newCompanyPan',
            employer_address_proof: 'newAddressProof',
            employer_utility_bill: 'newUtilityBill',
        };
        const result = await employerCompanyDetails.updateEmployerCompanyDetails(body);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_employer_company_details($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            ['UPDATE', body.user_id, body.user_id, body.employer_company_name, body.employer_company_phone_number, body.employer_company_email_id, body.employer_office_address, body.employer_company_pan_number, body.employer_address_proof, body.employer_utility_bill],
        );
        expect(result).toEqual({ statusCode: 200, message: 'Updated', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const body = {
            user_id: 'mockUserId',
            employer_company_name: 'newCompanyName',
            employer_company_phone_number: 'newCompanyPhone',
            employer_company_email_id: 'newCompanyEmail',
            employer_office_address: 'newOfficeAddress',
            employer_company_pan_number: 'newCompanyPan',
            employer_address_proof: 'newAddressProof',
            employer_utility_bill: 'newUtilityBill',
        };
        try {
            await employerCompanyDetails.updateEmployerCompanyDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getEmployerCompanyDetails', () => {
    it('should get employer company details', async () => {
        const mockAuth = 'mockAuthId';
        const mockResult = { rows: [{ /* mock data */ }] };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await employerCompanyDetails.getEmployerCompanyDetails(mockAuth);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1',
            [mockAuth],
        );
        expect(result).toEqual({ statusCode: 200, message: '', data: mockResult.rows });
    });

    it('should return error when user details do not exist', async () => {
        const mockAuth = 'mockAuthId';
        dbConnection.getClient().query.mockResolvedValueOnce({ rows: [] });

        const result = await employerCompanyDetails.getEmployerCompanyDetails(mockAuth);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1',
            [mockAuth],
        );
        expect(result).toEqual({ statusCode: 400, message: 'User details doesnot exist', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await employerCompanyDetails.getEmployerCompanyDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('employerCompanyDetails test case', () => {
    it('should create and update employer company details', async () => {
        const mockBody = {
            user_id: 'mockUserId',
            employer_company_name: 'mockCompanyName',
            employer_company_phone_number: 'mockPhoneNumber',
            employer_company_email_id: 'mockEmail',
            employer_office_address: 'mockAddress',
            employer_company_pan_number: 'mockPanNumber',
            employer_address_proof: 'mockAddressProof',
            employer_utility_bill: 'mockUtilityBill',
        };
        const mockResult = { rows: [{ /* mock data */ }] };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await employerCompanyDetails.employerCompanyDetails(mockBody);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1',
            [mockBody.user_id],
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_employer_company_details($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            ['INSERT', mockBody.user_id, mockBody.user_id, mockBody.employer_company_name, mockBody.employer_company_phone_number, mockBody.employer_company_email_id, mockBody.employer_office_address, mockBody.employer_company_pan_number, mockBody.employer_address_proof, mockBody.employer_utility_bill],
        );
        expect(result).toEqual({ statusCode: 201, message: 'Created', data: {} });
    });

    it('should handle database error', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockBody = {
            user_id: 'mockUserId',
            employer_company_name: 'mockCompanyName',
            employer_company_phone_number: 'mockPhoneNumber',
            employer_company_email_id: 'mockEmail',
            employer_office_address: 'mockAddress',
            employer_company_pan_number: 'mockPanNumber',
            employer_address_proof: 'mockAddressProof',
            employer_utility_bill: 'mockUtilityBill',
        };
        try {
            await employerCompanyDetails.getEmployerCompanyDetails(mockBody);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});