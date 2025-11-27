# Portfolio Frontend

A modern React-based portfolio website with blog functionality, built with Vite and Tailwind CSS.

## Live URLs

- **Frontend URL**: [Your deployed frontend URL]
- **Backend API URL**: [Your deployed API URL]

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

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (optional):
   ```
   VITE_API_URL=http://localhost:5000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Deployment

### Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variable: `VITE_API_URL=your_api_url`
4. Deploy

### Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Set environment variable: `VITE_API_URL=your_api_url`
6. Deploy

## Connecting to Backend

Make sure to set the `VITE_API_URL` environment variable to point to your deployed backend API. For local development, the default is `http://localhost:5000`.

## License

MIT
