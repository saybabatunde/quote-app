# Product Requirements Document — Random Motivational Quote App

## Overview
A minimal single-page web app that displays a random motivational quote. Users refresh the browser to see a new quote.

## Core Features

### 1. Display Random Quote
- Show a single motivational quote on page load and on each browser refresh
- Quote includes: text and author
- Fetch from a public quotes API (no authentication required)

### 2. Simple UI
- Centered, readable layout
- Quote text prominently displayed
- Author attribution below the quote
- Minimal styling — focus on clarity

### 3. Auto-refresh (Optional)
- Button to fetch a new quote without refreshing the page (nice-to-have)

## Non-Features
- User accounts/authentication
- Saving favorite quotes
- Database or backend
- Complex animations

## Success Criteria
- App loads and displays a quote within 1 second
- Quote changes on each page load/refresh
- Works in modern browsers (Chrome, Firefox, Safari, Edge)
- No external dependencies beyond a quotes API

## Tech Stack (Suggested)
- **Frontend:** Plain HTML, CSS, JavaScript (no frameworks unless needed)
- **API:** Free quotes API (e.g., Quotable, ZenQuotes)
- **Hosting:** Static (GitHub Pages, Vercel, Netlify)

## Acceptance Criteria
- [ ] App displays a random quote on load
- [ ] Quote text is readable and centered
- [ ] Author name is displayed
- [ ] API calls work reliably
- [ ] No console errors on load
