import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dbConfig } from './config/db';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmployeesModule } from './modules/employees/employees.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { DesignationsModule } from './modules/designations/designations.module';
import { SalariesModule } from './modules/salaries/salaries.module';
import { AttendancesModule } from './modules/attendances/attendances.module';
import { LeavesModule } from './modules/leaves/leaves.module';
import { LeaveTypesModule } from './modules/leave-types/leave-types.module';
import { PerformanceReviewsModule } from './modules/performance-reviews/performance-reviews.module';
import { PromotionsModule } from './modules/promotions/promotions.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: dbConfig,
      inject: [ConfigService],
    }),
    EmployeesModule,
    DepartmentsModule,
    DesignationsModule,
    SalariesModule,
    AttendancesModule,
    LeavesModule,
    LeaveTypesModule,
    PerformanceReviewsModule,
    PromotionsModule,
    UsersModule,
    RolesModule,
  ],
})
export class AppModule {}
