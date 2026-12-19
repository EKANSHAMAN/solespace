# SOLESPACE 👟

### Find Your Next Pair.

SOLESPACE is a modern sneaker shopping experience built for the Quickeee Software Development Intern Engineering Assignment. It provides a complete e-commerce journey, from browsing sneakers to placing a mock order.

**[Live Demo](https://solespace-zeta.vercel.app/)** · **[GitHub Repository](https://github.com/EKANSHAMAN/solespace)**

---

## Overview

SOLESPACE is designed around a clean, editorial shopping experience with a distinctive black, off-white, and orange visual identity. The interface focuses on product discovery, straightforward navigation, transparent pricing, and a smooth checkout journey.

The application is frontend-only and uses mock data and simulated payment processing. No real transactions are performed.

## Features

### 1. Product Discovery
- Browse a catalogue of 12 sneaker products.
- Product images, brands, pricing, MRP, and discount information.
- Search products by name or brand.
- Filter by product category.
- Sort by price and discount.
- Select shoe sizes before adding products to the bag.

### 2. Shopping Bag
- Add and remove products.
- Update product quantities.
- Maintain separate cart entries for different sizes.
- Automatic price and discount calculations.
- Free delivery on orders of ₹999 or above.
- Persistent cart data using LocalStorage.

### 3. Coupons
- Multiple promotional coupons.
- Flat and percentage-based discounts.
- Minimum order value validation.
- Maximum discount limits.
- Coupon expiry and eligibility checks.
- Apply or remove coupons.

### 4. Checkout
- Add, edit, select, and delete delivery addresses.
- Persist saved addresses using LocalStorage.
- UPI ID validation.
- Credit/debit card input validation and network detection.
- Net Banking with bank selection.
- Cash on Delivery for eligible orders below ₹5,000.
- Dynamic order summary and payment validation.

### 5. Order Confirmation
- Simulated payment processing.
- Unique order ID.
- Order details and purchased products.
- Delivery address and payment method.
- Estimated delivery date.
- Cart clearing after successful order placement.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Client-side navigation |
| Context API | Global cart and checkout state |
| useReducer | Predictable state management |
| LocalStorage | Client-side persistence |
| Lucide React | Icons |
| Vitest | Unit testing |
| Vercel | Deployment |

## Application Flow

```text
Product Listing
      |
      v
Shopping Bag
      |
      v
Coupons
      |
      v
Checkout
      |
      v
Order Success
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/EKANSHAMAN/solespace.git
```

Navigate to the project directory:

```bash
cd solespace
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Run Tests

```bash
npm run test
```

### Production Build

```bash
npm run build
```

## Design Approach

The visual direction of SOLESPACE is based on a minimal, premium sneaker-store aesthetic.

Key design decisions:

- A restrained black, off-white, and orange colour palette.
- Strong typography and clear visual hierarchy.
- Product imagery as the primary visual focus.
- Consistent spacing and reusable UI components.
- Responsive layouts for mobile, tablet, and desktop.
- Clear feedback for shopping and checkout interactions.

The goal was to create an interface that feels like a focused retail experience rather than a generic e-commerce template.

## Project Structure

```text
solespace/
├── public/
│   └── products/
├── src/
│   ├── components/
│   │   └── checkout/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Important Note

SOLESPACE is a frontend engineering assignment project.

- Product and coupon information uses mock data.
- Cart and address information is stored locally in the browser.
- Payment processing is simulated.
- No real payment information is submitted or processed.
- No backend or real order fulfilment is connected.

## Author

**Ekansh Narayan Mishra**

- GitHub: [@EKANSHAMAN](https://github.com/EKANSHAMAN)
- Project: [SOLESPACE](https://solespace-zeta.vercel.app/)

---

Made with ❤️ by Ekansh
