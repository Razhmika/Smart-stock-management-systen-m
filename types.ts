
export enum UserRole {
  ADMIN = 'Admin',
  STOCK_MANAGER = 'Stock Manager',
  MANAGER = 'Manager',
  DESIGNER = 'Designer'
}

export interface User {
  username: string;
  email: string;
  role: UserRole;
  password?: string;
  mobile?: string;
}

export type MaterialCategory = 'Plate' | 'Pipe';

export interface BaseMaterial {
  id: string;
  name: string;
  category: MaterialCategory;
  raw: number;
  process: number;
  finished: number;
}

export interface PlateMaterial extends BaseMaterial {
  category: 'Plate';
  length: number;
  height: number;
  width: number;
}

export interface PipeMaterial extends BaseMaterial {
  category: 'Pipe';
  diameter: number;
  length: number;
}

export type Material = PlateMaterial | PipeMaterial;

export interface VendorOrder {
  id: string;
  materialType: string;
  quantity: number;
  status: 'Pending' | 'Delivered';
  vendorName: string;
}

export interface VendorAccount {
  companyName: string;
  vendorName: string;
  email: string;
  mobile: string;
}
