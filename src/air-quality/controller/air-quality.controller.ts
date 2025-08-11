import { 
	Controller, 
	Get, 
	Query, 
	BadRequestException,
	NotFoundException 
  } from '@nestjs/common';
  import { AirQualityService } from '../service/air-quality.service';
  
  @Controller('air-quality')
  export class AirQualityController {
	constructor(private readonly airQualityService: AirQualityService) {}
  
	@Get()
	async getAirQuality(
	  @Query('latitude') latitude: string,
	  @Query('longitude') longitude: string,
	) {
	  if (!latitude || !longitude) {
		throw new BadRequestException('Latitude and longitude are required');
	  }
	  
	  return this.airQualityService.getAirQuality(latitude, longitude);
	}
  
	@Get('paris/most-polluted')
	async getMostPolluted() {
	  return this.airQualityService.getMostPollutedParis();
	}
  }