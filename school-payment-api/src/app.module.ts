import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OrdersModule } from './orders/orders.module';
import { OrderStatusModule } from './order-status/order-status.module';
import { PaymentModule } from './payment/payment.module';
import { WebhookModule } from './webhook/webhook.module';
import { TransactionsModule } from './transactions/transactions.module';

@Module({
  imports: [
    // 1. Loads the .env file
    ConfigModule.forRoot({
      isGlobal: true, // Makes config available everywhere
    }),
    
    // 2. Connects to MongoDB using the URI from the .env file
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),
    
    UsersModule,
    
    AuthModule,
    
    OrdersModule,
    
    OrderStatusModule,
    
    PaymentModule,
    
    WebhookModule,
    
    TransactionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}