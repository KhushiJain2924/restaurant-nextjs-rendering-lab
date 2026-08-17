import { NextResponse } from "next/server";

const menu = [
  {
    id: 1,
    name: "Paneer Tikka",
    category: "Starters",
    price: 220,
    description: "Grilled Indian cottage cheese with spices and vegetables",
  },
  {
    id: 2,
    name: "Veg Biryani",
    category: "Main Course",
    price: 280,
    description: "Aromatic basmati rice cooked with vegetables and Indian spices",
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "South Indian",
    price: 160,
    description: "Crispy dosa served with potato masala, sambar and chutney",
  },
  {
    id: 4,
    name: "Pav Bhaji",
    category: "Fast Food",
    price: 140,
    description: "Spiced vegetable curry served with buttery pav",
  },
  {
    id: 5,
    name: "Chole Bhature",
    category: "North Indian",
    price: 180,
    description: "Spicy chickpeas served with fluffy fried bhature",
  },
  {
    id: 6,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 100,
    description: "Soft milk-solid dumplings served in sugar syrup",
  },
];

export async function GET() {
  return NextResponse.json(menu);
}