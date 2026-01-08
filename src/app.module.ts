import { Module } from '@nestjs/common';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';
import { ProductModule } from './product/product.module';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { UserModule } from './user/user.module';
import { DiscountCardController } from './discount-card/discount-card.controller';
import { DiscountCardService } from './discount-card/discount-card.service';
import { DiscountCardModule } from './discount-card/discount-card.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Database } from 'sqlite3';
import { Users, Products, DiscountCards, CouponAttempts } from './Entities';
import { ThrottlerModule } from '@nestjs/throttler';
import { CouponAttemptsModule } from './coupon-attempts/coupon-attempts.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV}`,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'sqlite',
        database: 'app.db',
        entities: [Users, Products, DiscountCards, CouponAttempts],
        synchronize: true,
      }),
    }),

    ProductModule, UserModule, DiscountCardModule, CouponAttemptsModule],
})
export class AppModule { }
