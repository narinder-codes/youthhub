const employeremployerMasterDetailsdbController = require('../db_models/employer/employer-master-details.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
  return {
    getClient: jest.fn(),
  };
});

const mockClient = {
  query: jest.fn().mockReturnValue({ rows: [{ sub_category_name: 'mocked data' }] })
};
jest.mock('../db_models/db', () => ({
  getClient: () => mockClient
}));


describe('getEmployerMasterDetails', () => {
  it('should return sub category names for address_proof', async () => {
    const mockData = 'address_proof';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_Address_proof_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should map database result to sub_category_name for address_proof', async () => {
    const mockData = 'address_proof';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(result.data).toEqual(['Address Proof 1', 'Address Proof 2']);
  });

  it('should return sub category names for utility_bill', async () => {
    const mockData = 'utility_bill';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_utility_bill_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return company_category for utility_bill', async () => {
    const mockData = 'company_category';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_company_category_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return job_type for utility_bill', async () => {
    const mockData = 'job_type';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_work_timing_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return work_place for utility_bill', async () => {
    const mockData = 'work_place';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_mode_of_work_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return work_shift for utility_bill', async () => {
    const mockData = 'work_shift';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_work_shift_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return work_hours for utility_bill', async () => {
    const mockData = 'work_hours';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_work_hours_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return experience_requiredfor utility_bill', async () => {
    const mockData = 'experience_required';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_experience_required_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return education_qualification for utility_bill', async () => {
    const mockData = 'education_qualification';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_eduction_degree_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return job_location for utility_bill', async () => {
    const mockData = 'job_location';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_city_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return application_status for utility_bill', async () => {
    const mockData = 'application_status';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_application_status_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });

  it('should return field_of_study for utility_bill', async () => {
    const mockData = 'field_of_study';
    const mockRows = [{ sub_category_name: 'Address Proof 1' }, { sub_category_name: 'Address Proof 2' }];
    dbConnection.getClient().query.mockResolvedValueOnce({ rows: mockRows });

    const result = await employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData);

    expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_category_master_eduction_degree_field_of_study_vw');
    expect(result).toEqual({ statusCode: 200, message: '', data: ['Address Proof 1', 'Address Proof 2'] });
  });


  it('should handle database error for address_proof', async () => {
    const mockData = 'address_proof';
    const mockError = new Error('Database error');
    dbConnection.getClient().query.mockImplementationOnce(() => { throw mockError; });

    await expect(employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData)).rejects.toThrow({ statusCode: 500, message: mockError, data: {} });
  });

  it('should handle database error for utility_bill', async () => {
    const mockData = 'utility_bill';
    const mockError = new Error('Database error');
    dbConnection.getClient().query.mockImplementationOnce(() => { throw mockError; });

    await expect(employeremployerMasterDetailsdbController.getEmployerMasterDetails(mockData)).rejects.toThrow({ statusCode: 500, message: mockError, data: {} });
  });

  // Add similar error handling test cases for other data cases
});