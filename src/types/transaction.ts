import {
  PaymentSystem,
  Properties,
  PropertyTransacations,
  Transactions,
} from "@/generated/prisma";

export interface IPropertyTransaction extends PropertyTransacations {
  property: Properties;
}

export interface CustomTransactions extends Transactions {
  paymentSystem: PaymentSystem;
  propertyTransaction: IPropertyTransaction;
}
