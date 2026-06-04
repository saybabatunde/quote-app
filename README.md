# Random Motivational Quote App

A minimal single-page web app that displays a random motivational quote on page load.

## Features

- **Random Quote Display** — Shows a new motivational quote on each page load
- **Quote Button** — Click "New Quote" to fetch without refreshing the page
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Error Handling** — Shows a fallback quote if the API is unavailable
- **No Dependencies** — Plain HTML, CSS, and JavaScript

## How to Use

1. **Local:** Open `index.html` in any modern web browser
2. **Deploy:** Push to GitHub and use GitHub Pages, Vercel, or Netlify

## API

Uses the [Quotable API](https://quotable.io/) — free and requires no authentication.

- Endpoint: `https://quotable.io/random`
- Returns: `{ _id, content, author }`

## Browser Support

Works in all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## File Structure

```
.
├── index.html   # Single HTML file with inline CSS and JavaScript
├── PRD.md       # Product requirements
└── README.md    # This file
```

## Deployment

### GitHub Pages
1. Push to GitHub
2. Go to repository Settings → Pages
3. Select "Deploy from a branch" and choose `main`
4. Your app will be live at `https://<username>.github.io/<repo-name>`

### Vercel
1. Connect your GitHub repo to Vercel
2. Vercel auto-detects it as a static site
3. Deploy with one click

### Netlify
1. Drag & drop `index.html` to Netlify
2. Or connect your GitHub repo
3. Live in seconds

## Troubleshooting

**Quote not loading?**
- Check your internet connection
- Open browser console (F12) for error messages
- The app will show a fallback quote if the API fails

**Button not working?**
- Refresh the page
- Clear browser cache

## License

MIT
