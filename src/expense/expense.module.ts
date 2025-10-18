import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExpenseResolver } from './expense.resolver';
import { ExpenseService } from './expense.service';
import { Expense, ExpenseSchema } from './schema/expense.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Expense.name, schema: ExpenseSchema }]),
  ],
  providers: [ExpenseResolver, ExpenseService],
})
export class ExpenseModule {}
