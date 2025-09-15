# ShopEasy - React Shopping Cart Application

A modern e-commerce shopping cart application built with React and TypeScript. This project contains intentional bugs for debugging practice.

## Features

- **Product Catalog**: Browse products with filtering and sorting
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Simple login system
- **Discount System**: Apply coupon codes for discounts
- **Responsive Design**: Works on desktop and mobile devices
- **Search Functionality**: Find products by name
- **Category Filtering**: Filter products by category

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

## Usage

- **Browse Products**: View the product catalog, use search and filters
- **Add to Cart**: Click "Add to Cart" on any product
- **Manage Cart**: Open cart sidebar, adjust quantities, apply discount codes
- **Login**: Click login button, use any email/password combination
- **Checkout**: Process orders through the cart

### Discount Code
Try using the discount code `SAVE10` for a 10% discount!

## 🐛 Debugging Challenge

This application contains **4 subtle bugs** that need to be identified and fixed:

### Bug Categories:
- **State Management Issues** - Problems with how React state is updated
- **Memory Management** - Resource cleanup and performance issues  
- **Logic Errors** - Incorrect conditional logic or comparisons
- **Async Handling** - Issues with asynchronous operations and timing

### Expected Behavior vs Actual Issues:
1. **Cart Updates**: Cart should properly reflect quantity changes and additions
2. **Loading States**: Loading indicators should show/hide correctly
3. **Discount System**: Discount calculations should work reliably
4. **Authentication**: Login process should handle loading states properly

## Debugging Tips

- Test all interactive features thoroughly
- Pay attention to state updates and re-renders
- Check browser console for any errors or warnings
- Test edge cases (empty states, rapid clicking, etc.)
- Monitor network requests and async operations
- Look for memory leaks or performance issues

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety and development experience
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern CSS features

## Project Structure

```
src/
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
├── index.css            # Global styles
└── components/
    ├── Header.tsx       # Navigation header
    ├── ProductCatalog.tsx # Product listing and filters
    ├── CartSidebar.tsx  # Shopping cart sidebar
    └── AuthModal.tsx    # Login modal
```

## Success Criteria

Once all bugs are fixed, the application should:
- ✅ Update cart quantities correctly
- ✅ Show loading states appropriately  
- ✅ Apply discounts accurately
- ✅ Handle login flow smoothly
- ✅ Perform efficiently without memory leaks
- ✅ Work consistently across user interactions

Happy debugging! 🔍✨