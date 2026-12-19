# SOLESPACE 👟

### Find Your Next Pair.

SOLESPACE is a modern sneaker shopping experience built for the **Quickeee Software Development Intern Engineering Assignment**. It provides a complete e-commerce journey, from browsing sneakers to placing a mock order.

**[Live Demo](https://solespace-zeta.vercel.app/)** · **[GitHub Repository](https://github.com/EKANSHAMAN/solespace)** · **[Demo Video](https://drive.google.com/file/d/1pKdPgoLBqlQ9Tz4WJsHtCrevgOqqk_2f/view?usp=sharing)**

---

## Overview

SOLESPACE is designed around a clean, editorial shopping experience with a distinctive black, off-white, and orange visual identity. The interface focuses on product discovery, straightforward navigation, transparent pricing, and a smooth checkout journey.

The application is frontend-only and uses mock data and simulated payment processing. No real transactions are performed.

---

## Application Screenshots

### 1. Product Listing

Browse sneakers with product images, brand information, prices, discounts, search, category filters, sorting, and size selection.

![Product Listing](screenshots/01-product-listing.png)

### 2. Shopping Bag

Manage selected products, update quantities, remove items, view price breakdowns, and access available coupons.

![Shopping Bag](screenshots/02-shopping-bag.png)

### 3. Coupons

Explore promotional offers, validate coupon codes, and apply eligible discounts to your shopping bag.

![Coupons](screenshots/03-coupons.png)

### 4. Checkout

Select a delivery address, choose a payment method, validate payment details, and review the final order amount.

![Checkout](screenshots/04-checkout.png)

### 5. Order Success

View order confirmation, generated order ID, purchased products, payment information, and estimated delivery date.

![Order Success](screenshots/05-order-success.png)

---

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

---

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

---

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

---

## Design Thought Process

The design of SOLESPACE was guided by three principles:

### 1. Visual Identity

I chose a minimal black, off-white, and orange colour palette to create a premium sneaker-shopping identity. Bold typography and carefully spaced layouts help establish a strong visual hierarchy.

### 2. Shopping Experience

The shopping journey follows a straightforward sequence: discover products, select sizes, manage the bag, apply offers, complete checkout, and receive order confirmation. Each screen focuses on its primary task without unnecessary visual clutter.

### 3. Functional Clarity

I focused on making important interactions understandable through immediate feedback, validation messages, clear pricing breakdowns, persistent cart data, and responsive layouts.

The intention was to balance visual appeal with practical usability rather than prioritizing appearance alone.

---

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

---

## Project Structure

```text
solespace/
├── public/
│   └── products/
├── screenshots/
│   ├── 01-product-listing.png
│   ├── 02-shopping-bag.png
│   ├── 03-coupons.png
│   ├── 04-checkout.png
│   └── 05-order-success.png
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
├── README.md
└── vite.config.js
```

---

## Important Note

SOLESPACE is a frontend engineering assignment project.

- Product and coupon information uses mock data.
- Cart and address information is stored locally in the browser.
- Payment processing is simulated.
- No real payment information is submitted or processed.
- No backend or real order fulfilment is connected.

---

## Author

**Ekansh Narayan Mishra**

- GitHub: [@EKANSHAMAN](https://github.com/EKANSHAMAN)
- Project: [SOLESPACE](https://solespace-zeta.vercel.app/)

---

Made with ❤️ by Ekansh