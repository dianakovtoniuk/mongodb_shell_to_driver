export interface Product {
  _id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

export type AuthMode = 'login' | 'signup';

export interface AuthData {
  email: string;
  password: string;
}
