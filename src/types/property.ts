import {
  PaymentSystem,
  Properties,
  PropertyTransacations,
  Transactions,
} from "@/generated/prisma";

export interface ResponseProperty {
  data: Properties[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

export interface CustomTransactions extends Transactions {
  paymentSystem: PaymentSystem;
}

export interface CustomPropertyTransacationsType extends PropertyTransacations {
  transaction: CustomTransactions;
}

export interface CustomPropertyType extends Properties {
  propertyTransaction: CustomPropertyTransacationsType;
}
