import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AirQualityDocument = HydratedDocument<AirQuality>;

@Schema({ timestamps: true })
export class AirQuality {
  @Prop()
  location: string;

  @Prop()
  latitude: number;

  @Prop()
  longitude: number;

  @Prop({ type: Object })
  pollution: {
    ts: string;
    aqius: number;
    mainus: string;
    aqicn: number;
    maincn: string;
  };

  @Prop({ type: Object })
  weather?: any;

  @Prop()
  createdAt?: Date;
}

export const AirQualitySchema = SchemaFactory.createForClass(AirQuality);