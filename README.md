# RevolutionCart

E-commerce shopping cart application built with React, TypeScript, and Redux Toolkit.

## Quick Start

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **pnpm** (package manager)

### Installation

```bash
pnpm install
```

### Development

Start the development server with Hot Module Replacement (HMR):

```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
pnpm build
```

### Preview Production Build

Preview the production build locally:

```bash
pnpm preview
```

### Linting

Run ESLint to check code quality:

```bash
pnpm lint
```

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19.2.0 |
| **Language** | TypeScript 5.9 |
| **Build Tool** | Vite 7.3.1 |
| **State Management** | Redux Toolkit 2.11.2 + React Redux 9.2.0 |
| **Routing** | React Router DOM 7.13.1 |
| **Styling** | Tailwind CSS 4.2.1 + Flowbite React 0.12.17 |
| **Icons** | React Icons 5.6.0 |
| **Compiler** | React Compiler (babel-plugin-react-compiler) |

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── cards/          # Card components (ProductCard, CheckoutCard)
│   ├── Cart/           # Cart-related components
│   └── NavBar/         # Navigation bar
├── features/           # Redux slices and feature logic
│   ├── cart/           # Shopping cart state management
│   ├── product/        # Products state management
│   └── products.json   # Mock product data
├── hooks/              # Custom React hooks
│   ├── UseCart/        # Cart-related hooks
│   ├── UseProducts/    # Product-related hooks
│   └── ...
├── pages/              # Page components
│   ├── home/           # Home page with product listing
│   ├── checkout/       # Checkout page
│   └── product/        # Product detail page
├── router/             # React Router configuration
├── store/              # Redux store configuration
├── templates/          # Page templates
├── App.tsx             # Root component
└── main.tsx            # Application entry point
```

## Features

- **Product Catalog**: Browse available products with images and prices
- **Shopping Cart**: Add, update, and remove items from cart
- **Real-time Calculations**: Automatic subtotal, tax (16%), and total calculation
- **Discount System**: 10% discount automatically applied when total exceeds $1,000
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS and Flowbite

## State Management

### Redux Store

The store is configured with two main slices:

- **products**: Product catalog state
- **cart**: Shopping cart state with automatic calculations

### Cart Calculations

- `subTotal`: Sum of (quantity × price) for all items
- `taxes`: subTotal × 0.16 (16% tax rate)
- `total`: subTotal + taxes
- `totalAfterDiscount`: Applies 10% discount if total > $1,000

## Routing

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Main page with product listing |
| `/checkout` | Checkout | Shopping cart checkout page |

## Path Aliases

The following path aliases are configured in `vite.config.ts`:

```typescript
{
  "src": "/src",
  "assets": "/src/assets",
  "components": "/src/components",
  "store": "/src/store",
  "hooks": "/src/hooks",
  "pages": "/src/pages",
  "router": "/src/router",
  "features": "/src/features",
  "templates": "/src/templates",
  "utils": "/src/utils"
}
```

## Development Conventions

- **TypeScript** for type safety
- **Functional components** with React hooks
- **Redux Toolkit** patterns for state management
- **Path aliases** for cleaner imports

## License

Private project - Technical Test
