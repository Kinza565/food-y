# FoodWagon - Project Documentation

## Project Overview
- **Brand**: FoodWagon
- **Type**: Food Delivery Website
- **Tech Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with providers
│   ├── page.tsx        # Home page
│   ├── globals.css     # Global styles
│   ├── menu/
│   │   └── page.tsx   # Menu page with filters
│   ├── about/
│   │   └── page.tsx   # About page
│   └── contact/
│       └── page.tsx   # Contact page
├── components/
│   ├── Navbar.tsx      # Sticky responsive navbar
│   ├── Footer.tsx      # Footer with links
│   ├── Button.tsx      # Reusable button
│   ├── FoodCard.tsx   # Food item card
│   └── CartSidebar.tsx # Cart sidebar
├── context/
│   └── CartContext.tsx # Cart state management
└── data/
    └── foodData.ts     # Static data
```

## Features
- Full responsive design
- Add to cart functionality
- Cart sidebar with item count
- Category filtering on menu page
- Smooth Framer Motion animations
- Contact form with validation
- Mobile-first approach
