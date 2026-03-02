const { Client } = require('pg');
const dbModule = require('../db_models/db'); // Replace with the actual path to dbModule

jest.mock('pg', () => {
  const mClient = {
    connect: jest.fn(),
    on: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

describe('connectDB', () => {
  it('should create a new client and connect to the database', async () => {
    const mockConnect = jest.fn();
    Client.mockImplementation(() => {
      return {
        connect: mockConnect,
      };
    });

    await dbModule.connectDB();

    expect(Client).toHaveBeenCalledWith({
      host: 'mocked_host',
      port: 'mocked_port',
      user: 'mocked_user',
      password: 'mocked_password',
      database: 'mocked_database',
      ssl: { rejectUnauthorized: false },
    });
    expect(mockConnect).toHaveBeenCalled();
  });

  it('should handle errors and capture them', async () => {
    const mockCaptureError = jest.fn();
    const mockClient = {
      connect: jest.fn().mockRejectedValue('mocked_error'),
      on: jest.fn((event, callback) => {
        if (event === 'error') {
          callback('mocked_error');
        }
      }),
    };


    Client.mockImplementation(() => mockClient);
    jest.spyOn(dbModule, 'captureError');

    await dbModule.connectDB();

    expect(dbModule.captureError).toHaveBeenCalledWith('mocked_error');
    expect(console.error).toHaveBeenCalledWith('Unexpected Error:', 'mocked_error');

    // Trigger the error event explicitly
    mockClient.on('error', 'mocked_error');
    expect(dbModule.captureError).toHaveBeenCalledWith('mocked_error');
    expect(console.error).toHaveBeenCalledWith('Unexpected Error:', 'mocked_error');
  });
});

describe('getClient', () => {
  it('should return the client', () => {
    const mockClient = jest.fn();
    dbModule.client = mockClient;

    const result = dbModule.getClient();

    expect(result).toBe(mockClient);
  });
});