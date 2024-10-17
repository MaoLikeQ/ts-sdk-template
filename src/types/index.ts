export interface IProduct {
  id?: number;
  name?: string;
}
export interface IProductState {
  products?: IProduct[];
  loading?: boolean;
}
