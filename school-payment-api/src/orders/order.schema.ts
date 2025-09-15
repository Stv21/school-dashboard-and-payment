import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  studentId: string;

  @Prop({ required: true })
  studentName: string;

  @Prop({ required: true })
  feeType: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true, enum: ['pending', 'paid', 'failed', 'cancelled'], default: 'pending' })
  status: string;

  @Prop()
  paymentMethod?: string;

  @Prop()
  transactionId?: string;

  @Prop()
  dueDate?: Date;

  @Prop()
  paidDate?: Date;

  @Prop()
  description?: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);