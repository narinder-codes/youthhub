const employerJobRequirementsDbController = require('../db_models/employer/employer-job-requirements.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('employerJobRequirements', () => {
    it('should create and update employer job requirements and return status code 201', async () => {
      const mockBody = {
        user_id: 'mockUserId',
        job_id: 'mockJobId',
        education_qualification : "mockeducation_qualification",
        field_of_study : "mockfield_of_study",
        skills_required : "mockskills_required",
        required_experience : "mockrequired_experience",
        gender  : "mockgender" ,
        monthly_salary : "mockmonthly_salary",
        additional_information : "mockadditional_information",
        documents_required : "mockdocuments_required"
        // other required fields
      };
  
      dbConnection.getClient().query.mockResolvedValueOnce();
  
      const result = await employerJobRequirementsDbController.employerJobRequirements(mockBody);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'call public.create_update_employer_jobs_requirements($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)',
        ['INSERT', mockBody.job_id, mockBody.user_id, mockBody.education_qualification, mockBody.field_of_study, mockBody.skills_required, mockBody.required_experience, mockBody.gender, mockBody.monthly_salary, mockBody.additional_information, mockBody.documents_required],
      );
      expect(result).toEqual({ statusCode: 201, message: 'Created', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockData = {
            user_id: 'mockUserId',
            job_id: 'mockJobId',
            education_qualification : "mockeducation_qualification",
            field_of_study : "mockfield_of_study",
            skills_required : "mockskills_required",
            required_experience : "mockrequired_experience",
            gender  : "mockgender" ,
            monthly_salary : "mockmonthly_salary",
            additional_information : "mockadditional_information",
            documents_required : "mockdocuments_required"
          };
        try {
            await employerJobRequirementsDbController.employerJobRequirements(mockData);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });

  describe('updateEmployerJobRequirements', () => {
    it('should create and update employer job requirements and return status code 201', async () => {
      const mockBody = {
        user_id: 'mockUserId',
        job_id: 'mockJobId',
        education_qualification : "mockeducation_qualification",
        field_of_study : "mockfield_of_study",
        skills_required : "mockskills_required",
        required_experience : "mockrequired_experience",
        gender  : "mockgender" ,
        monthly_salary : "mockmonthly_salary",
        additional_information : "mockadditional_information",
        documents_required : "mockdocuments_required"
        // other required fields
      };
  
      dbConnection.getClient().query.mockResolvedValueOnce();
  
      const result = await employerJobRequirementsDbController.updateEmployerJobRequirements(mockBody);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'call public.create_update_employer_jobs_requirements($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)',
        ['INSERT', mockBody.job_id, mockBody.user_id, mockBody.education_qualification, mockBody.field_of_study, mockBody.skills_required, mockBody.required_experience, mockBody.gender, mockBody.monthly_salary, mockBody.additional_information, mockBody.documents_required],
      );
      expect(result).toEqual({ statusCode: 200, message: 'Updated', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockData = {
            user_id: 'mockUserId',
            job_id: 'mockJobId',
            education_qualification : "mockeducation_qualification",
            field_of_study : "mockfield_of_study",
            skills_required : "mockskills_required",
            required_experience : "mockrequired_experience",
            gender  : "mockgender" ,
            monthly_salary : "mockmonthly_salary",
            additional_information : "mockadditional_information",
            documents_required : "mockdocuments_required"
          };
        try {
            await employerJobRequirementsDbController.updateEmployerJobRequirements(mockData);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });

  describe('getEmployerJobRequirements', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerJobRequirementsDbController.getEmployerJobRequirements(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_jobs_requirements_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerJobRequirementsDbController.getEmployerJobRequirements(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_jobs_requirements_vw WHERE employer_id= $1`,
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
          await employerJobRequirementsDbController.getEmployerJobRequirements(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});