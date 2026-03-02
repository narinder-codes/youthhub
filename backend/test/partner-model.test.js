const webhookDbModel = require('../db_models/partner/partner.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('getCandidates', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const jobId = '123';
        const result = await webhookDbModel.getCandidates(jobId);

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
        const result = await webhookDbModel.getCandidates(jobId);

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
            await webhookDbModel.getCandidates(jobId);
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
    
        const result = await webhookDbModel.applicationStatusDetails(mockBody);
    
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
    
        const result = await webhookDbModel.applicationStatusDetails(mockBody);
    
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
    
        const result = await webhookDbModel.applicationStatusDetails(mockBody);
    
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
            await webhookDbModel.applicationStatusDetails(mockBody);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": mockError, "data": {} });
        }
    });
})

describe('getEnrolledDetails', () => {
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 123;

        const result = await webhookDbModel.getEnrolledDetails(user_id);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from learning.get_DR_reddys_API2_vw WHERE account_login_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });

    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 456;

        const result = await webhookDbModel.getEnrolledDetails(user_id);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from learning.get_DR_reddys_API2_vw WHERE account_login_id= $1`, ["456"]);
        expect(result).toEqual({ "statusCode": 400, "message": "No record found", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 789;

        try {
            await webhookDbModel.getEnrolledDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error'});
        }
    });
})

describe('courseStatusDetails', () => {
  afterEach(() => {
    jest.clearAllMocks(); // Clear all mock calls after each test
  });

  it('should handle invalid course completion status', async () => {
    const result = await webhookDbModel.courseStatusDetails([
      { course_completion_status: 'InvalidStatus' },
    ]);
    expect(result).toEqual({ statusCode: 400, message: 'Invalid course completion status' });
  });

  it('should handle no record found', async () => {
    dbConnection.getClient().query.mockResolvedValue({ rowCount: 0 }); // Mock the SELECT query response with 0 rows
    const result = await webhookDbModel.courseStatusDetails([
      {
        user_name: 'mockedUserName',
        email_id: 'mockedEmail',
        mobile_no: 'mockedMobile',
        course_id: 'mockedCourseId',
        course_partner_name: 'mockedPartnerName',
        course_name: 'mockedCourseName',
        course_completion_status: 'Completed',
        course_subpartner_name: 'mockedSubpartner',
        course_certificate_link: 'mockedCertificateLink',
        course_certified_date: '2022-01-01',
      },
    ]);
    expect(result).toEqual({ statusCode: 400, message: 'No record found' });
  });

  it('should update course completion status successfully', async () => {
    dbConnection.getClient().query.mockResolvedValue({ rowCount: 1 }); // Mock the SELECT query response with 1 row
    dbConnection.getClient().query.mockResolvedValueOnce(true); // Mock the successful call to learning.update_course_completion_status
    const result = await webhookDbModel.courseStatusDetails([
      {
        user_name: 'mockedUserName',
        email_id: 'mockedEmail',
        mobile_no: 'mockedMobile',
        course_id: 'mockedCourseId',
        course_partner_name: 'mockedPartnerName',
        course_name: 'mockedCourseName',
        course_completion_status: 'Completed',
        course_subpartner_name: 'mockedSubpartner',
        course_certificate_link: 'mockedCertificateLink',
        course_certified_date: '2022-01-01',
      },
    ]);
    expect(result).toEqual({ statusCode: 200, message: 'Course status updated successfully' });
  });

  it('should handle database error', async () => {
    dbConnection.getClient().query.mockRejectedValue(new Error('Database error')); // Mock the database query to throw an error
    await expect(webhookDbModel.courseStatusDetails([
      {
        user_name: 'mockedUserName',
        email_id: 'mockedEmail',
        mobile_no: 'mockedMobile',
        course_id: 'mockedCourseId',
        course_partner_name: 'mockedPartnerName',
        course_name: 'mockedCourseName',
        course_completion_status: 'Completed',
        course_subpartner_name: 'mockedSubpartner',
        course_certificate_link: 'mockedCertificateLink',
        course_certified_date: '2022-01-01',
      },
    ])).rejects.toThrow({ statusCode: 500, message: 'Database error', data: {} });
  });
});