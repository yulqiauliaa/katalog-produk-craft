export type StockStatus = 'Tersedia' | 'Habis';

export type StockFilter = 'Semua' | StockStatus;

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stockStatus: StockStatus;
  description: string;
  tag: string;
}

export type NewProductInput = Omit<Product, 'id'>;

export interface StudentInfo {
  name: string;
  nim: string;
  program: string;
  university: string;
  catalogTitle: string;
  assignmentNote: string;
}
