import { InputType, Field, Float } from '@nestjs/graphql';

@InputType()
export class CreateExpenseInput {
  @Field()
  title: string;

  @Field(() => Float)
  amount: number;

  @Field()
  category: string;
}
