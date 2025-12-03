import {
  PaymentSystem,
  Properties,
  PropertyTransacations,
  PropertyType,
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

export interface PropertyWithPropertyType extends Properties {
  propertyType: PropertyType;
}

export type PropertyListingType = "LISTING" | "PENDING" | "TRASH";
