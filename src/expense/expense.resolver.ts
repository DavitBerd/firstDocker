import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ExpenseService } from './expense.service';

import { CreateExpenseInput } from './dto/create-expense.input';
import { UpdateExpenseInput } from './dto/update-expense.input';
import { Expense } from './schema/expense.schema';

@Resolver(() => Expense)
export class ExpenseResolver {
  constructor(private readonly expenseService: ExpenseService) {}

  @Mutation(() => Expense)
  createExpense(@Args('input') input: CreateExpenseInput) {
    return this.expenseService.create(input);
  }

  @Query(() => [Expense])
  getExpenses() {
    return this.expenseService.findAll();
  }

  @Query(() => Expense)
  getExpense(@Args('id', { type: () => ID }) id: string) {
    return this.expenseService.findOne(id);
  }

  @Mutation(() => Expense)
  updateExpense(@Args('input') input: UpdateExpenseInput) {
    return this.expenseService.update(input);
  }

  @Mutation(() => Expense)
  deleteExpense(@Args('id', { type: () => ID }) id: string) {
    return this.expenseService.remove(id);
  }
}
