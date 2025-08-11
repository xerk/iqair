import { Test, TestingModule } from '@nestjs/testing';
import { AirQualityController } from './air-quality.controller';
import { AirQualityService } from '../service/air-quality.service';
import { BadRequestException } from '@nestjs/common';

describe('AirQualityController', () => {
  let controller: AirQualityController;
  let service: AirQualityService;

  const mockService = {
    getAirQuality: jest.fn(),
    getMostPollutedParis: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AirQualityController],
      providers: [
        {
          provide: AirQualityService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<AirQualityController>(AirQualityController);
    service = module.get<AirQualityService>(AirQualityService);
  });

  describe('GET /air-quality', () => {
    it('should return air quality data', async () => {
      const mockResult = {
        Result: {
          Pollution: {
            ts: '2024-01-01T00:00:00.000Z',
            aqius: 55,
            mainus: 'p2',
            aqicn: 23,
            maincn: 'p2',
          },
        },
      };

      mockService.getAirQuality.mockResolvedValue(mockResult);

      const result = await controller.getAirQuality('48.856613', '2.352222');
      
      expect(result).toEqual(mockResult);
      expect(mockService.getAirQuality).toHaveBeenCalledWith('48.856613', '2.352222');
    });

    it('should throw BadRequestException when coordinates are missing', async () => {
      await expect(controller.getAirQuality('', ''))
        .rejects
        .toThrow(BadRequestException);
    });
  });

  describe('GET /air-quality/paris/most-polluted', () => {
    it('should return most polluted time', async () => {
      const mockResult = {
        datetime: new Date(),
        aqius: 150,
        mainus: 'p2',
      };

      mockService.getMostPollutedParis.mockResolvedValue(mockResult);

      const result = await controller.getMostPolluted();
      
      expect(result).toEqual(mockResult);
    });
  });
});