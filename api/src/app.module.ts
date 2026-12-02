import { Module } from '@nestjs/common';
import { ProductMySQLController } from './infrastructure/controllers/product-mysql.controller';
import { ProductSQLServerController } from './infrastructure/controllers/product-sqlserver.controller';
import { ProductMySQLService } from './application/services/product-mysql.service';
import { ProductSQLServerService } from './application/services/product-sqlserver.service';
import { ProductMySQLRepository } from './infrastructure/repositories/product-mysql.repository';

@Module({
  imports: [],
  controllers: [
    ProductMySQLController,
    ProductSQLServerController,
  ],
  providers: [ProductMySQLService, ProductSQLServerService, ProductMySQLRepository],
})
export class AppModule {}