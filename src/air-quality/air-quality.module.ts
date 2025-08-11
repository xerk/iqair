import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AirQualityService } from './service/air-quality.service';
import { AirQualityController } from './controller/air-quality.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { AirQuality, AirQualitySchema } from './schemas/air-quality.schema';
import { HttpModule } from '@nestjs/axios';

@Module({
	imports: [
		ConfigModule,
		MongooseModule.forFeature([
			{ name: AirQuality.name, schema: AirQualitySchema },
		]),
		HttpModule,
	],
  controllers: [AirQualityController],
  providers: [AirQualityService]
})
export class AirQualityModule {}
