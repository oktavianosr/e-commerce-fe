export interface Category {
  icon: string;
  label: string;
  sub: string;
  slug: string;
}

export interface Product {
  id: number;
  title: string;
  price: string;
  category: string;
  thumbnail: string;
  authorLogo: string;
  authorName: string;
  slug: string;
}

export interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  photo: string;
}

export interface Tool {
  logo: string;
  name: string;
  desc: string;
}
