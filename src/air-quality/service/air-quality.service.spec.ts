import { Test, TestingModule } from '@nestjs/testing';
import { AirQualityService } from './air-quality.service';
import { getModelToken } from '@nestjs/mongoose';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AirQuality } from '../schemas/air-quality.schema';

describe('AirQualityService', () => {
  let service: AirQualityService;

  const mockDocument = {
    save: jest.fn().mockResolvedValue({ _id: 'mockId' }),
  };
  
  const mockAirQualityModel = jest.fn().mockImplementation(() => mockDocument);
  
  Object.assign(mockAirQualityModel, {
    findOne: jest.fn().mockReturnValue({
      sort: jest.fn().mockReturnValue({
        exec: jest.fn(),
      }),
    }),
  });

  const mockHttpService = {
    axiosRef: {
      get: jest.fn(),
    },
  };

  const mockConfigService = {
    get: jest.fn().mockImplementation((key: string) => {
      if (key === 'IQAIR_API_URL') return 'http://api.airvisual.com/v2';
      if (key === 'IQAIR_API_KEY') return 'test-api-key';
      return null;
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AirQualityService,
        {
          provide: getModelToken(AirQuality.name),
          useValue: mockAirQualityModel,
        },
        {
          provide: HttpService,
          useValue: mockHttpService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<AirQualityService>(AirQualityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getAirQuality', () => {
    it('should fetch and save air quality data', async () => {
      const mockApiResponse = {
        data: {
          data: {
            city: 'Paris',
            current: {
              pollution: {
                ts: '2024-01-01T00:00:00.000Z',
                aqius: 55,
                mainus: 'p2',
                aqicn: 23,
                maincn: 'p2',
              },
              weather: {},
            },
          },
        },
      };

      mockHttpService.axiosRef.get.mockResolvedValue(mockApiResponse);

      const result = await service.getAirQuality('48.856613', '2.352222');

      expect(result).toHaveProperty('Result');
      expect(result.Result.Pollution.aqius).toBe(55);
    });
  });
});