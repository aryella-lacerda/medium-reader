# Medium Article Reader

A bare-bones React app that fetches and displays Medium article content in a clean, dark mode interface with AAA-compliant color contrast.

## Features

- **Two-screen UI**: Input screen for URL entry and article display screen
- **Dark Mode**: WCAG Level AAA color contrast (7:1 ratio) for optimal readability
- **API Integration**: Uses Unofficial Medium API via RapidAPI to fetch articles
- **Markdown Parsing**: Strips formatting and displays clean article text
- **Responsive Design**: Works on mobile and desktop
- **Error Handling**: Validates URLs and provides clear error messages

## Setup

### 1. Get RapidAPI Key

1. Visit [RapidAPI - Medium API](https://rapidapi.com/nishujain199719-vgIfuFHZxVZ/api/medium2)
2. Subscribe to the free tier (150 calls/month)
3. Copy your API key

### 2. Configure Environment Variables

1. Update `.env` in the project root:
   ```
   VITE_RAPIDAPI_KEY=your-api-key-here
   VITE_RAPIDAPI_HOST=medium2.p.rapidapi.com
   ```

2. Never commit `.env` to version control (already in `.gitignore`)

### 3. Install and Run

```bash
cd medium-reader

# Install dependencies
npm install

# Start dev server
npm run dev

# Open browser to http://localhost:5173
```

## Usage

1. Paste a Medium article URL (e.g., `https://medium.com/@author/article-title-abc123...`)
2. Click "Read Article"
3. Article content will load and display in dark mode
4. Click "Back" to return to the input screen

## Technical Stack

- **Build Tool**: Vite
- **Framework**: React with Hooks
- **API**: Unofficial Medium API (via RapidAPI)
- **Styling**: CSS with dark mode variables
- **Environment**: .env file for secrets

## Accessibility

- WCAG Level AAA contrast ratio (7:1 for normal text)
- Semantic HTML structure
- Focus states on interactive elements
- Responsive design for different screen sizes

## Project Structure

```
src/
├── App.jsx                 # Main component with state management
├── App.css                 # Global styles with dark mode
├── components/
│   ├── InputScreen.jsx     # URL input form
│   ├── InputScreen.css
│   ├── ArticleScreen.jsx   # Article display
│   └── ArticleScreen.css
├── main.jsx
└── index.css
```

## Development

```bash
# Development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes

- The app extracts article content using the Unofficial Medium API
- Free tier limits: 150 API calls per month
- Only article text is displayed; comments, author info, and ads are excluded
- Markdown formatting is stripped for clean reading experience
