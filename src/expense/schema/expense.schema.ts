import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
@Schema()
export class Expense {
  @Field(() => ID)
  id: string;

  @Prop({ required: true })
  @Field()
  title: string;

  @Prop({ required: true })
  @Field(() => Float)
  amount: number;

  @Prop({ required: true })
  @Field()
  category: string;

  @Prop({ default: () => new Date() })
  @Field()
  date: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
