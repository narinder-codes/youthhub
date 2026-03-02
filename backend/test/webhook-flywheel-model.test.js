const webhookDbController = require('../db_models/jobseeker/webhook-flyvheel.model');
const dbConnection = require('../db_models/db');
const fs = require('fs');
const copyFrom = require('pg-copy-streams').from

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

jest.mock('fs', () => {
    return {
        createReadStream: jest.fn(() => {
            // return your mock implementation here
        })
    };
});

describe('getCandidates', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const jobId = '123';
        const result = await webhookDbController.getCandidates(jobId);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_post_profile_API_vw WHERE job_id= $1`,
            [jobId]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const jobId = '123';
        const result = await webhookDbController.getCandidates(jobId);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_post_profile_API_vw WHERE job_id= $1`,
            [jobId]
        );
        expect(result).toEqual({ "statusCode": 400, "message": "There is no record for given jobId", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const jobId = '123';
        try {
            await webhookDbController.getCandidates(jobId);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error'});
        }
    });
});

describe('applicationStatusDetails',()=>{
    it('should update application status for each element in the body', async () => {
        const mockBody = [{
            job_source: 'example_source',
            user_name: 'John Doe',
            email_id: 'john.doe@example.com',
            mobile_no: '1234567890',
            date_of_birth: '1990-01-01',
            job_number: 'example_job_number',
            employer_id: 'example_employer_id',
            current_application_status: 'Applied'
        }];
        const mockResult = {
            rowCount: 1
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);
    
        const result = await webhookDbController.applicationStatusDetails(mockBody);
    
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `SELECT seeker.account_login_id FROM job_seeker_profile_tbl seeker 
            INNER JOIN public.job_application_tbl application 
            ON application.account_login_id = seeker.account_login_id
            WHERE seeker.active = 1 AND seeker.primary_email = $1
            AND seeker.primary_phone_number = $2 AND application.employer_id = $3
            AND application.job_number = $4`, [mockBody[0].email_id, mockBody[0].mobile_no, mockBody[0].employer_id, mockBody[0].job_number]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `call public.update_job_seeker_application_status_from_partner($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', mockBody[0].job_source, mockBody[0].user_name, mockBody[0].email_id, mockBody[0].mobile_no, mockBody[0].date_of_birth, mockBody[0].job_number, mockBody[0].employer_id, mockBody[0].current_application_status]);
        expect(result).toEqual({ "statusCode": 200, "message": "Application status updated successfully" });
    });
    
    it('should handle invalid application status for a job ID', async () => {
        const mockBody = [{
            job_source: 'example_source',
            user_name: 'John Doe',
            email_id: 'john.doe@example.com',
            mobile_no: '1234567890',
            date_of_birth: '1990-01-01',
            job_number: 'example_job_number',
            employer_id: 'example_employer_id',
            current_application_status: 'InvalidStatus'
        }];
    
        const result = await webhookDbController.applicationStatusDetails(mockBody);
    
        expect(result).toEqual({ "statusCode": 400, "message": `Invalid Application status for JobId ${mockBody[0].job_number}` });
    });
    
    it('should handle no results found for a job ID', async () => {
        const mockBody = [{
            job_source: 'example_source',
            user_name: 'John Doe',
            email_id: 'john.doe@example.com',
            mobile_no: '1234567890',
            date_of_birth: '1990-01-01',
            job_number: 'example_job_number',
            employer_id: 'example_employer_id',
            current_application_status: 'Applied'
        }];
        const mockResult = {
            rowCount: 0
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);
    
        const result = await webhookDbController.applicationStatusDetails(mockBody);
    
        expect(result).toEqual({ "statusCode": 400, "message": `No results found for this job ID ${mockBody[0].job_number}` });
    });
    
    it('should handle database error', async () => {
        const mockBody = [{
            job_source: 'example_source',
            user_name: 'John Doe',
            email_id: 'john.doe@example.com',
            mobile_no: '1234567890',
            date_of_birth: '1990-01-01',
            job_number: 'example_job_number',
            employer_id: 'example_employer_id',
            current_application_status: 'Applied'
        }];
        const mockError = "Database error";
        dbConnection.getClient().query.mockRejectedValue(mockError);
    
        try {
            await webhookDbController.applicationStatusDetails(mockBody);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": mockError, "data": {} });
        }
    });
})

// describe('jobListsWebhookDetails',()=>{
//     it('should handle webhook details and insert records successfully', async () => {
//         const mockCsvFile = "example,csv,file,contents";
//         const mockStream = {
//             query: jest.fn(() => ({
//                 pipe: jest.fn(),
//                 on: jest.fn(),
//                 catch: jest.fn()
//             })),
//             getClient: jest.fn(() => mockStream)
//         };
//         dbConnection.getClient.mockReturnValue(mockStream);
    
//         const result = await webhookDbController.jobListsWebhookDetails(mockCsvFile);
    
//         expect(fs.writeFileSync).toHaveBeenCalledWith("cleanedup.csv", mockCsvFile);
//         expect(dbConnection.getClient).toHaveBeenCalled();
//         expect(mockStream.query).toHaveBeenCalledWith(copyFrom(`COPY job_master_tbl FROM STDIN DELIMITERS ',' CSV HEADER`));
//         expect(fs.createReadStream).toHaveBeenCalledWith('cleanedup.csv');
//         expect(result).toEqual({ "statusCode": 200, "message": "Record inserted successfully" });
//     });
    
//     it('should handle error during file stream', async () => {
//         const mockCsvFile = "example,csv,file,contents";
//         const mockError = "File stream error";
//         const mockStream = {
//             query: jest.fn(() => ({
//                 pipe: jest.fn(),
//                 on: jest.fn(),
//                 catch: jest.fn()
//             })),
//             getClient: jest.fn(() => mockStream)
//         };
//         dbConnection.getClient.mockReturnValue(mockStream);
//         fs.createReadStream.mockImplementation(() => { throw new Error(mockError); });
    
//         try {
//             await webhookDbController.jobListsWebhookDetails(mockCsvFile);
//         } catch (error) {
//             expect(error).toEqual({ "statusCode": 400, "message": mockError, "data": {} });
//         }
//     });
// })