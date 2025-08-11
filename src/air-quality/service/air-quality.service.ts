import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { Cron } from '@nestjs/schedule';
import { AirQuality, AirQualityDocument } from '../schemas/air-quality.schema';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AirQualityService {
  private readonly logger = new Logger(AirQualityService.name);

  constructor(
    @InjectModel(AirQuality.name) 
    private airQualityModel: Model<AirQualityDocument>,
    private httpService: HttpService,
    private configService: ConfigService,
  ) {}

  async getAirQuality(lat: string, lon: string) {
    const apiUrl = this.configService.get('IQAIR_API_URL');
    const apiKey = this.configService.get('IQAIR_API_KEY');
    
    try {
      const response = await this.httpService.axiosRef.get(`${apiUrl}/nearest_city`, {
        params: { lat, lon, key: apiKey }
      });

      const cityData = response.data.data;
      
      // store in db
      const record = new this.airQualityModel({
        location: cityData.city,
        latitude: parseFloat(lat),
        longitude: parseFloat(lon),
        pollution: cityData.current.pollution,
        weather: cityData.current.weather,
      });
      
      await record.save();
      this.logger.log(`Saved ${cityData.city} data, AQI: ${cityData.current.pollution.aqius}`);

      return {
        Result: {
          Pollution: cityData.current.pollution
        }
      };
    } catch (err) {
      this.logger.error(`Failed to get air quality: ${err.message}`);
      throw err;
    }
  }

  async getMostPollutedParis() {
    const parisData = await this.airQualityModel
      .findOne({ 
        $or: [{ location: 'Paris' }, { location: /paris/i }]
      })
      .sort({ 'pollution.aqius': -1 })
      .exec();

    if (!parisData) {
      throw new NotFoundException('No Paris data found');
    }

    return {
      datetime: parisData.createdAt,
      aqius: parisData.pollution.aqius,
      mainus: parisData.pollution.mainus
    };
  }

  @Cron('* * * * *')
  async checkParisAirQuality() {
    this.logger.log('Checking Paris air quality');
    try {
      await this.getAirQuality('48.856613', '2.352222');
    } catch (error) {
      this.logger.error(`Paris check failed: ${error.message}`);
    }
  }
}