export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ApparelPiece {
  id: string;
  category: string; // e.g. "Outerwear", "Drape", "Footwear", "Accessory"
  name: string;
  description: string;
  brand: string;
  price: string; // e.g. "450 TND", "$145", "€135"
  imageUrl?: string;
}

export interface StyledLook {
  id: string;
  title: string;
  occasion: string;
  palette: ColorSwatch[];
  pieces: ApparelPiece[];
  designerNotes: string;
  imageUrl: string;
  createdAt: string;
  language: "en" | "fr" | "ar";
  colorTheory?: string;
  silhouetteRecommendations?: string;
}

export interface UserProfile {
  email: string;
  fullName: string;
  language: "en" | "fr" | "ar";
  currency: "TND" | "USD" | "EUR";
  profilePic?: string;
}

export interface CommunityLook {
  id: string;
  authorName: string;
  authorPic?: string;
  title: string;
  occasion: string;
  imageUrl: string;
  likes: number;
  hasLiked?: boolean;
  designerNotes: string;
  palette: ColorSwatch[];
}

export interface AIToolService {
  id: string;
  number: string;
  title: string;
  tagline: string;
  badge?: string;
  description: string;
  imageSrc: string;
  features: string[];
}

