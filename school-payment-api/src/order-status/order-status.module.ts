import { Module } from '@nestjs/common';
import { OrderStatusService } from './order-status.service';

@Module({
  providers: [OrderStatusService]
})
export class OrderStatusModule {}
