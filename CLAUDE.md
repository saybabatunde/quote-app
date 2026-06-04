# Project: Random Motivational Quote App

## Overview
A minimal single-page web app displaying a random motivational quote on page load and refresh.

## What We're Building
- HTML + CSS + vanilla JavaScript (no frameworks)
- Fetches quotes from a free public API
- Shows quote text + author
- Optional: button to fetch new quote without refreshing

## Architecture

### File Structure
```
project/
├── index.html        # Single HTML page, includes inline CSS and JS
├── PRD.md           # Product requirements
└── README.md        # Setup and deployment instructions
```

### Quotes API
Using **Quotable** API (https://quotable.io/random) — free, no auth required.
- Response: `{ _id, content, author }`
- Fallback: If API fails, show a default quote

## Development Workflow

### Getting Started
1. Create `index.html` with basic structure
2. Add CSS for centered layout, readable typography
3. Add JavaScript to fetch quote on load, display it
4. Test locally in browser
5. Add "New Quote" button for UX

### Testing
- Test in multiple browsers (Chrome, Firefox, Safari)
- Verify API calls work
- Check console for errors
- Test network failure handling (fallback quote)

### Deployment
- Push to GitHub
- Deploy to Vercel or GitHub Pages (static hosting)

## Coding Notes
- Keep it simple — one HTML file is fine
- Use `async/await` for API calls
- Error handling: show a fallback quote if API fails
- No external CSS libraries — write minimal custom CSS

## File Locations
- **PRD:** C:\Users\Owner\.claude\projects\PRD.md
- **App:** C:\Users\Owner\.claude\projects\ (TBD: index.html, etc.)
