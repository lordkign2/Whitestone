# Whitestone Schools Website

A modern, responsive primary school website built with Next.js 16, featuring a neubrutalism design aesthetic with Sky Blue and Gold accents.

## Features

### Pages
- **Home**: Engaging hero section, school features, learning approach, testimonials, and events
- **About**: School history, mission, values, and leadership team
- **Academics**: Curriculum details, class levels, learning approach, and extracurricular activities
- **News & Events**: Latest updates, upcoming events, and newsletter signup
- **Contact**: Contact form, school information, and campus map

### Functionality
- **Modals**: Interactive "See More" functionality for detailed content
- **API Integration**: Form submissions for contact and newsletter signup
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Animations**: Smooth transitions and scroll-based animations with Framer Motion

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Deployment

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com), the creators of Next.js.

## Project Structure

```
src/
├── app/                 # App Router pages and layouts
│   ├── about/           # About page
│   ├── academics/       # Academics page
│   ├── contact/         # Contact page
│   ├── news-events/     # News & Events page
│   ├── globals.css      # Global styles
│   └── layout.tsx       # Root layout
├── components/          # Reusable UI components
│   ├── Modal.tsx        # Modal component for detailed views
│   └── ...              # Other components
├── app/api/             # API routes
│   ├── contact/         # Contact form API
│   ├── events/          # Events management API
│   └── newsletter/      # Newsletter signup API
└── ...
```

## Customization

### Colors
The website uses a consistent color palette:
- Primary: Sky Blue (#1E90FF)
- Dark: Black (#0A0A0A)
- Accent: Gold (#FFD700)
- Light: White (#FFFFFF)
- Soft: Light Blue (#F0F8FF)

### Fonts
The site uses the Geist font family optimized with `next/font`.

## API Endpoints

- `POST /api/contact` - Submit contact form
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/events` - Retrieve events (with optional filtering)
- `POST /api/events` - Create new events

## Components

### Modal
A reusable modal component for displaying detailed content with:
- Smooth animations
- Keyboard accessibility (ESC to close)
- Background click to close
- Responsive design

## Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)

## Performance

- Optimized images with Next.js Image component
- Code splitting with dynamic imports
- Server-side rendering for fast initial loads
- Efficient animations with Framer Motion

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## Development Guidelines

### Code Style
- Follow TypeScript best practices
- Use functional components with hooks
- Maintain consistent naming conventions
- Write descriptive commit messages

### Component Structure
- Keep components small and focused
- Use TypeScript interfaces for props
- Implement proper error handling
- Ensure accessibility compliance

### Styling
- Use Tailwind CSS utility classes
- Maintain consistent spacing and typography
- Follow the neubrutalism design principles
- Ensure proper contrast for accessibility

## License

This project is proprietary to Whitestone Schools and should not be distributed without permission.

## Support

For support, contact the development team or create an issue in the repository.