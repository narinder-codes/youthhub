const employerAboutJob = require('../db_models/employer/employer-about-job.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
      getClient: jest.fn(),
    };
  });

  describe('employerAboutJob', () => {
    it('should insert employerAboutJob in the database', async () => {
      const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
      const mockClient = {
        query: mockQuery,
      };
      dbConnection.getClient.mockReturnValue(mockClient);

      const body = {
        user_id: 'mocked_user_id',
        job_domain: 'example.com',
        job_title: '100',
        job_type: 'Category A',
        work_place: '1M',
        work_shift: 'on sight',
        work_hours: '10',
        number_of_positions: '10',
        working_days: '7',
        job_location:"pune",
        job_description:"test" 
      };

      const result = await employerAboutJob.employerAboutJob(body);

      expect(dbConnection.getClient).toHaveBeenCalled();
      expect(mockQuery).toHaveBeenCalledWith(
        `call public.create_update_employer_about_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        ['INSERT', 'mocked_user_id', null, 'example.com', '100', 'Category A', '1M', 'on sight', '10', '10', '7','pune','test']
      );
      expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(2, `SELECT pg_sequence_last_value('public.sequence_job_id')`);
      expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": { job_id: 2 } });

    });
    
    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
  
        const body = {
            user_id: 'mocked_user_id',
            job_id : '112',
            job_domain: 'example.com',
            job_title: '100',
            job_type: 'Category A',
            work_place: '1M',
            work_shift: 'on sight',
            work_hours: '10',
            number_of_positions: '10',
            working_days: '7',
            job_location:"pune",
            job_description:"test"
          };
  
        try {
          await employerAboutJob.employerAboutJob(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
  });

describe('updateEmployerAboutJob', () => {
    it('should update employer about job details and return statusCode 200 and message "Updated"', async () => {
        const body = {
            user_id: 'user_id_example',
            job_id: 'job_id_example',
            job_domain: 'IT',
            job_title: 'Example Job',
            job_type: 'Full-time',
            work_place: 'Office',
            work_shift: 'Day',
            work_hours: '8 hours',
            number_of_positions: 5,
            working_days: 'Monday to Friday',
            job_location: 'Example Location',
            job_description: 'This is an example job description'
        };
        const mockResult = { rowCount: 1 };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const result = await employerAboutJob.updateEmployerAboutJob(body);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `call public.create_update_employer_about_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
            ['UPDATE', 'job_id_example', 'user_id_example', 'IT', 'Example Job', 'Full-time', 'Office', 'Day', '8 hours', 5, 'Monday to Friday', 'Example Location', 'This is an example job description']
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
            job_id: 'job_id_example',
            job_domain: 'IT',
            job_title: 'Example Job',
            job_type: 'Full-time',
            work_place: 'Office',
            work_shift: 'Day',
            work_hours: '8 hours',
            number_of_positions: 5,
            working_days: 'Monday to Friday',
            job_location: 'Example Location',
            job_description: 'This is an example job description'
          };
  
        try {
          await employerAboutJob.updateEmployerAboutJob(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});


describe('getEmployerAboutJob', () => {
  it('should return job details for a valid employer and job ID', async () => {
    const user_id = 'validUserId';
    const job_id = 'validJobId';
    const mockQuery = jest.fn().mockReturnValueOnce({ rows: [{ /* mock job details */ }] });
    dbConnection.getClient().query.mockImplementationOnce(mockQuery);

    const auth = { user_id, job_id };
    const result = await employerAboutJob.getEmployerAboutJob(auth);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
      'select * from public.get_employer_about_job_vw WHERE employer_id= $1 and job_id= $2',
      [user_id, job_id],
    );
    expect(result).toEqual({ statusCode: 200, message: '', data: [{ /* mock job details */ }] });
  });

  it('should return error for non-existent job ID', async () => {
    const user_id = 'validUserId';
    const job_id = 'nonExistentJobId';
    const mockQuery = jest.fn().mockReturnValueOnce({ rows: [] });
    dbConnection.getClient().query.mockImplementationOnce(mockQuery);

    const auth = { user_id, job_id };
    const result = await employerAboutJob.getEmployerAboutJob(auth);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
      'select * from public.get_employer_about_job_vw WHERE employer_id= $1 and job_id= $2',
      [user_id, job_id],
    );
    expect(result).toEqual({ statusCode: 400, message: 'Job_id doesnot exist', data: {} });
  });

  it('should handle errors and throw an error object', async () => {
    const mockQuery = jest.fn().mockRejectedValue('mocked_error');
    const mockClient = {
      query: mockQuery,
    };
    dbConnection.getClient.mockReturnValue(mockClient);

    const body = {
         user_id : 'validUserId',
         job_id : 'validJobId'
      };

    try {
      await employerAboutJob.getEmployerAboutJob(body);
    } catch (error) {
      expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
    }
  });
});
  