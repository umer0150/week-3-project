# week-3-project

# React Auth Frontend

A React + TypeScript authentication frontend built with:

- React Router
- TanStack Query
- Axios
- Zustand
- React Hook Form
- Zod
- Tailwind CSS

## Features

- User Registration
- User Login
- JWT Authentication
- Auto Refresh Token Handling
- Protected Routes
- Role-Based Access Control (Admin/User)
- Persistent Authentication with Zustand
- Form Validation using Zod
- Toast Notifications
- Responsive UI

## Project Structure

```text
src/
├── api/          # Axios instance and API functions
├── components/   # Reusable UI and layouts
├── hooks/        # Authentication hooks
├── lib/          # Zod schemas
├── pages/        # Application pages
├── store/        # Zustand store
├── types/        # TypeScript types
├── App.tsx       # Routes and providers
└── main.tsx      # Application entry point
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

## Run Development Server

```bash
npm run dev
```

## Build Production

```bash
npm run build
```

## Authentication Flow

1. User logs in.
2. Backend returns access token.
3. Refresh token is stored in HttpOnly cookie.
4. Access token is stored in Zustand.
5. Axios automatically refreshes expired access tokens.
6. Protected routes verify authentication and roles.

## Pages

- Login
- Register
- Dashboard
- Admin

## Author

Muhammad Umer