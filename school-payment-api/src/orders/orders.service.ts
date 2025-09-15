import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';

export interface CreateOrderDto {
  studentId: string;
  studentName: string;
  feeType: string;
  amount: number;
  dueDate?: Date;
  description?: string;
}

export interface UpdateOrderDto {
  status?: string;
  paymentMethod?: string;
  transactionId?: string;
  paidDate?: Date;
}

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const createdOrder = new this.orderModel(createOrderDto);
    return createdOrder.save();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().exec();
  }

  async findById(id: string): Promise<Order | null> {
    return this.orderModel.findById(id).exec();
  }

  async findByStudentId(studentId: string): Promise<Order[]> {
    return this.orderModel.find({ studentId }).exec();
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order | null> {
    return this.orderModel
      .findByIdAndUpdate(id, updateOrderDto, { new: true })
      .exec();
  }

  async delete(id: string): Promise<Order | null> {
    return this.orderModel.findByIdAndDelete(id).exec();
  }

  async markAsPaid(id: string, paymentMethod: string, transactionId: string): Promise<Order | null> {
    return this.orderModel
      .findByIdAndUpdate(
        id,
        {
          status: 'paid',
          paymentMethod,
          transactionId,
          paidDate: new Date(),
        },
        { new: true }
      )
      .exec();
  }

  async markAsFailed(id: string): Promise<Order | null> {
    return this.orderModel
      .findByIdAndUpdate(id, { status: 'failed' }, { new: true })
      .exec();
  }
}
