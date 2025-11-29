# ClearShot AI

A full-stack web application for AI-powered image processing with three main tools:
- **Remove Background**: Instantly remove backgrounds from any photo
- **Remove Object**: Erase unwanted elements with AI precision
- **Enhance Photo**: Boost image quality with AI enhancement

## Features

- Drag & drop + file picker for image uploads
- Client-side preview and before/after comparison slider
- Progress indicators during processing
- Free web-quality downloads
- HD download with credits (paywall integration ready)
- Mobile-responsive design
- Dark/Light mode support
- Rate limiting and file validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setting Up the API Key

1. Go to **Replit → Tools → Secrets** (or the padlock icon in the sidebar)
2. Add a new secret with the following details:
   - **Key**: `CLEARSHOT_BG_API_KEY`
   - **Value**: Your image processing API key (e.g., from remove.bg, PhotoRoom, or similar service)

> **Note**: If no API key is configured, the app will run in demo mode and return the original image.

### Running the Application

```bash
# Install dependencies
npm install

# Development mode (with hot reloading)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:5000`

## API Endpoints

### POST /api/remove-bg
Remove background from an image.

```bash
curl -X POST http://localhost:5000/api/remove-bg \
  -F "image=@/path/to/your/image.jpg" \
  --output processed.png
```

### POST /api/remove-object
Remove objects from an image.

```bash
curl -X POST http://localhost:5000/api/remove-object \
  -F "image=@/path/to/your/image.jpg" \
  --output processed.png
```

### POST /api/enhance
Enhance image quality.

```bash
curl -X POST http://localhost:5000/api/enhance \
  -F "image=@/path/to/your/image.jpg" \
  --output processed.png
```

### GET /api/credits/:visitorId
Check user credits for HD downloads.

```bash
curl http://localhost:5000/api/credits/user123
```

## File Validation

- **Supported formats**: JPG, PNG, WEBP
- **Maximum file size**: 25MB
- **Rate limit**: 10 requests per minute per IP

## Customizing the External Provider

To use a different image processing provider, update the endpoint URLs in `server/routes.ts`:

```typescript
const processedBuffer = await processImageWithExternalAPI(
  req.file.buffer,
  req.file.mimetype,
  "https://your-provider-api.com/v1/remove" // Change this URL
);
```

Common providers:
- **remove.bg**: `https://api.remove.bg/v1.0/removebg`
- **PhotoRoom**: `https://sdk.photoroom.com/v1/segment`
- **Clipdrop**: `https://clipdrop-api.co/remove-background/v1`

## Security

- API keys are stored in Replit Secrets and never exposed to the client
- All image processing happens server-side
- Images are processed in memory and not stored permanently
- Rate limiting prevents abuse

## Image Deletion Policy

- Images are processed in memory and immediately discarded after response
- No images are stored on the server
- All temporary data is automatically cleaned up

## Monetization (TODO)

The app includes a mock paywall for HD downloads. To enable real payments:

1. Set up Stripe in Replit Secrets (`STRIPE_SECRET_KEY`)
2. Implement payment processing in `/api/credits/purchase`
3. Connect the PaywallModal to the payment flow

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express
- **File Handling**: Multer
- **Rate Limiting**: express-rate-limit

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Route pages
│   │   └── lib/           # Utilities
├── server/                 # Express backend
│   ├── routes.ts          # API endpoints
│   └── storage.ts         # Data storage
├── shared/                 # Shared types
│   └── schema.ts          # Zod schemas
└── README.md
```

## License

MIT
