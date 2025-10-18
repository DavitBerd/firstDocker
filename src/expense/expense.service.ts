import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateExpenseInput } from './dto/create-expense.input';
import { UpdateExpenseInput } from './dto/update-expense.input';
import { Expense } from './schema/expense.schema';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
  ) {}

  async create(input: CreateExpenseInput) {
    const newExpense = new this.expenseModel(input);
    return newExpense.save();
  }

  async findAll() {
    return this.expenseModel.find().exec();
  }

  async findOne(id: string) {
    return this.expenseModel.findById(id).exec();
  }

  async update(input: UpdateExpenseInput) {
    return this.expenseModel
      .findByIdAndUpdate(input.id, input, { new: true })
      .exec();
  }

  async remove(id: string) {
    return this.expenseModel.findByIdAndDelete(id).exec();
  }
}
