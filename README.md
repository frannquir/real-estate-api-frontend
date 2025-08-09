# Real Estate Dashboard

A modern, responsive React/Next.js frontend for managing real estate properties. Built with TypeScript, Tailwind CSS, and Shadcn/ui components.

## Features

- 📊 Dashboard with property statistics and overview
- 🏠 Complete property management (Create, Read, Update, Delete)
- 🔍 Advanced filtering by type, status, price range, and location
- 📱 Responsive design that works on desktop and mobile
- ✅ Form validation with Zod and React Hook Form
- 🎨 Modern UI with Shadcn/ui components
- 🔄 Real-time data updates

## Tech Stack

- **Frontend Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Form Management**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18 or later
- Your Real Estate API running on `http://localhost:8000`

### Installation

1. Navigate to the project directory:
   ```bash
   cd real-estate-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API URL in `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard page
│   ├── properties/        # Properties management
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── ui/               # Shadcn/ui components
│   ├── dashboard-layout.tsx
│   ├── property-form.tsx
│   ├── property-list.tsx
│   └── property-filters.tsx
├── lib/                   # Utilities
│   ├── api.ts            # API client
│   └── utils.ts          # General utilities
└── types/                 # TypeScript type definitions
    └── property.ts        # Property-related types
```

## API Integration

The frontend connects to your PHP Laravel Real Estate API and supports:

- **GET /api/properties** - List properties with filtering and pagination
- **POST /api/properties** - Create new property
- **GET /api/properties/{id}** - Get single property
- **PATCH /api/properties/{id}** - Update property
- **DELETE /api/properties/{id}** - Delete property
- **GET /api/health** - Health check

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Property Fields

The application handles properties with these fields:
- Title, Description
- Price, Address, City, State, ZIP Code
- Bedrooms, Bathrooms, Square Feet
- Property Type: house, apartment, condo, townhouse, land
- Status: available, sold, pending, off_market
- Listing Date

## Usage

1. **Dashboard**: View property statistics and recent listings
2. **Properties Page**: 
   - View all properties in a grid layout
   - Filter by type, status, price range, and city
   - Add new properties with the "Add Property" button
   - Edit existing properties by clicking "Edit"
   - Delete properties with confirmation dialogs
3. **Form Validation**: All forms include comprehensive validation
4. **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind config in `tailwind.config.ts`
- Customize Shadcn/ui theme in `src/app/globals.css`

### API Configuration
- Update API endpoints in `src/lib/api.ts`
- Modify types in `src/types/property.ts` if your backend has different fields

## Notes

- Ensure your PHP API is running on `http://localhost:8000` before starting the frontend
- The application includes error handling for API failures
- All forms include client-side validation matching your API requirements
- The UI is built with accessibility and user experience in mind
