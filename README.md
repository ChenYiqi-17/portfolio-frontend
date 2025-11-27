# Portfolio Frontend

A modern React-based portfolio website with blog functionality, built with Vite and Tailwind CSS.

## Live URLs

- **Frontend URL**: https://portfolio-frontend-one-mu.vercel.app
- **Backend API URL**: https://portfolio-api-steel.vercel.app

## Features

- Responsive iOS-inspired design
- User authentication (Login/Register)
- Projects gallery
- Blog with comments
- Contact form
- Admin dashboard for content management
- Protected routes

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Vite
- Context API for state management

## Pages

- `/` - Home page (About Me)
- `/projects` - Projects gallery
- `/blog` - Blog posts list
- `/blog/:id` - Single blog post with comments
- `/contact` - Contact form
- `/login` - User login
- `/register` - User registration
- `/admin` - Protected admin dashboard

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ChenYiqi-17/portfolio-frontend.git
   cd portfolio-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=https://portfolio-api-steel.vercel.app
   ```

   For local development with a local backend:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Connecting to the Backend API

This frontend is designed to work with the Portfolio API backend.

- **Production**: The frontend is configured to connect to `https://portfolio-api-steel.vercel.app`
- **Local Development**: Set `VITE_API_URL=http://localhost:5000` in your `.env` file and run the backend locally

Backend Repository: https://github.com/ChenYiqi-17/portfolio-api

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Deployment

### Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variable: `VITE_API_URL=https://portfolio-api-steel.vercel.app`
4. Deploy

### Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Set environment variable: `VITE_API_URL=https://portfolio-api-steel.vercel.app`
6. Deploy

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## License

MIT
