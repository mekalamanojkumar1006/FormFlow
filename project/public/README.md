# Public Directory

This directory contains static files that can be accessed directly from the browser.

## Purpose
Static files placed here are served by Express without any server-side processing.

## Examples of files you can place here:
- CSS stylesheets
- JavaScript files
- Images (PNG, JPG, GIF, etc.)
- Fonts
- Favicon
- robots.txt

## How to access files
If you place a file called `style.css` in this directory, it will be accessible at:
```
http://localhost:3000/style.css
```

## Current Setup
The public directory is configured in `server.js` using:
```javascript
app.use(express.static(path.join(__dirname, 'public')));
```
