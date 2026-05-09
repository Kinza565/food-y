# TODO - FoodWagon Premium Production Finalization

- [x] Implement premium checkout form in `src/app/checkout/page.tsx`

  - [x] Customer Name, Phone, Address, Order Notes
  - [x] Payment method UI
  - [x] Order summary + total calculation (subtotal/delivery/total)
  - [x] Place Order button with validation + loading state
  - [x] Success state: clear cart + confirmation UI


- [ ] Wire premium cart UX
  - [ ] Ensure Navbar has a cart open trigger using `CartContext`
  - [ ] Ensure cart sidebar open/close works consistently
  
- [ ] Polish Food ordering UX
  - [ ] Improve `src/components/FoodCard.tsx` buttons/quantity controls
  - [ ] Add subtle animations/hover states without redesigning

- [ ] Improve CartSidebar
  - [ ] Better empty-state + totals typography
  - [ ] Ensure responsive layout for mobile
  - [ ] Add checkout CTA robustness

- [ ] QA & performance
  - [ ] Remove any console errors
  - [ ] Run `npm run dev` and confirm no runtime errors
  - [ ] Run `npm run build` successfully
  - [ ] Verify flow: Menu -> Add to Cart -> Checkout -> Success -> Cart cleared

