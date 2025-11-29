# ClearShot AI

## Overview
ClearShot AI is a full-stack web application for AI-powered image processing. It provides three main tools: Remove Background, Remove Object, and Enhance Photo.

## Current State
- **Frontend**: Complete with React, Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express server with API routes for image processing
- **Features**: Drag-drop upload, before/after slider, progress indicators, dark mode

## Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # UI components (header, footer, upload-zone, etc.)
│   │   ├── pages/         # Route pages (home, remove-background, remove-object, enhance)
│   │   └── lib/           # Utilities
├── server/                 # Express backend
│   ├── routes.ts          # API endpoints (/api/remove-bg, /api/remove-object, /api/enhance)
│   └── storage.ts         # Credits storage
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Zod validation schemas
```

## Key Files
- `client/src/App.tsx` - Main app with routing
- `client/src/components/upload-zone.tsx` - Image upload component
- `client/src/components/before-after-slider.tsx` - Result comparison slider
- `server/routes.ts` - API endpoints with multer file handling
- `shared/schema.ts` - Type definitions and validation

## API Routes
- `POST /api/remove-bg` - Remove background from image
- `POST /api/remove-object` - Remove objects from image
- `POST /api/enhance` - Enhance image quality
- `GET /api/credits/:visitorId` - Check user credits

## Configuration
- API Key: Set `CLEARSHOT_BG_API_KEY` in Replit Secrets
- Port: Uses PORT env variable or defaults to 5000

## Running
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm start`

## Design System
- Primary color: #6C8CF5 (HSL: 225 85% 69%)
- Font: Inter
- Theme: Light/Dark mode support

## Recent Changes
- Initial MVP implementation with all three image processing tools
- Mobile-responsive design with clean white UI
- Before/after comparison slider for results
- Mock paywall for HD downloads
