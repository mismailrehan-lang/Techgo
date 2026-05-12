export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'mobile' | 'computer';
  subCategory: string;
  images: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  specs: Record<string, string>;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  customerInfo: {
    name: string;
    address: string;
    phone: string;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  wishlist: string[];
}
