export interface Company {
  companyId: number;
  companyName: string;
  authCode: string;
  address: string;
}

export interface FavoriteProduct {
  productCode: string;
  displayName: string;
  officialName: string;
}

export interface Product {
  productCode: string;
  displayName: string;
}

export interface OrderItemState {
  id: string;
  useOther: boolean;
  favoriteCode: string;
  otherCode: string;
  widthType: 'preset' | 'custom';
  widthPreset: string;
  widthCustom: string;
  lengthType: 'preset' | 'custom';
  lengthPreset: string;
  lengthCustom: string;
  rolls: string;
}

export interface OrderRequest {
  authCode: string;
  productCode: string;
  productName: string;
  width: number;
  length: number;
  rolls: number;
  deliverTo?: string;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  orderDate?: string;
}
