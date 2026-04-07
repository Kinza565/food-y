export interface FoodItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: 'desi' | 'fastfood' | 'chinese'
  rating: number
  popular: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
}

export const categories: Category[] = [
  { id: 'desi', name: 'Desi Food', icon: '🍛' },
  { id: 'fastfood', name: 'Fast Food', icon: '🍔' },
  { id: 'chinese', name: 'Chinese', icon: '🥡' },
]

export const foodItems: FoodItem[] = [
  {
    id: 1,
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with tender chicken and exotic spices',
    price: 350,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
    category: 'desi',
    rating: 4.8,
    popular: true,
  },
  {
    id: 2,
    name: 'Classic Cheese Burger',
    description: 'Juicy beef patty with melted cheese, fresh lettuce, and special sauce',
    price: 299,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    category: 'fastfood',
    rating: 4.6,
    popular: true,
  },
  {
    id: 3,
    name: 'Pepperoni Pizza',
    description: 'Classic Italian pizza with pepperoni, mozzarella, and herbs',
    price: 799,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'fastfood',
    rating: 4.7,
    popular: true,
  },
  {
    id: 4,
    name: 'Chicken Fried Rice',
    description: 'Wok-fried rice with chicken, vegetables, and soy sauce',
    price: 250,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
    category: 'chinese',
    rating: 4.5,
    popular: true,
  },
  {
    id: 5,
    name: 'Seekh Kebab',
    description: 'Minced meat skewers with aromatic spices, grilled to perfection',
    price: 400,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    category: 'desi',
    rating: 4.9,
    popular: false,
  },
  {
    id: 6,
    name: 'Chicken Manchurian',
    description: 'Crispy chicken in tangy Manchurian sauce with vegetables',
    price: 320,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop',
    category: 'chinese',
    rating: 4.6,
    popular: false,
  },
  {
    id: 7,
    name: 'Fish Tikka',
    description: 'Tender fish pieces marinated in yogurt and spices, grilled',
    price: 450,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop',
    category: 'desi',
    rating: 4.7,
    popular: false,
  },
  {
    id: 8,
    name: 'Loaded Fries',
    description: 'Crispy fries topped with cheese, bacon, and jalapeños',
    price: 220,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
    category: 'fastfood',
    rating: 4.4,
    popular: false,
  },
  {
    id: 9,
    name: 'Spring Rolls',
    description: 'Crispy vegetable spring rolls with sweet chili sauce',
    price: 180,
    image: 'https://images.unsplash.com/photo-1548507200-905b8c0c4a3e?w=400&h=300&fit=crop',
    category: 'chinese',
    rating: 4.3,
    popular: false,
  },
  {
    id: 10,
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils in creamy tomato gravy',
    price: 280,
    image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&h=300&fit=crop',
    category: 'desi',
    rating: 4.8,
    popular: false,
  },
  {
    id: 11,
    name: 'BBQ Wings',
    description: 'Crispy chicken wings glazed with smoky BBQ sauce',
    price: 350,
    image: 'https://images.unsplash.com/photo-1608039829572-9b0e18fe0dd8?w=400&h=300&fit=crop',
    category: 'fastfood',
    rating: 4.5,
    popular: false,
  },
  {
    id: 12,
    name: 'Hot & Sour Soup',
    description: 'Traditional Chinese soup with tofu, mushrooms, and bamboo shoots',
    price: 150,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    category: 'chinese',
    rating: 4.4,
    popular: false,
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Ahmed Khan',
    rating: 5,
    comment: 'Best food delivery in town! Fresh, hot, and delicious every time.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Sara Ali',
    rating: 5,
    comment: 'The biryani is amazing. Quick delivery and great packaging.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Mohammad Imran',
    rating: 4,
    comment: 'Great variety of dishes. The burgers are my favorite!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  },
]
