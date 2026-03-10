// Import required modules
const express = require('express');
const path = require('path');

// Initialize Express application
const app = express();

// Define port number (use environment variable or default to 3000)
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// Parse URL-encoded bodies (form data)
// This middleware makes form data available in req.body
app.use(express.urlencoded({ extended: true }));

// Parse JSON bodies (for API requests)
app.use(express.json());

// Serve static files from the 'public' directory
// Files in 'public' folder can be accessed directly via URL
app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// VIEW ENGINE CONFIGURATION
// ============================================

// Set EJS as the templating engine
// EJS allows us to embed JavaScript in HTML templates
app.set('view engine', 'ejs');

// Set the directory where template files are located
app.set('views', path.join(__dirname, 'views'));

// ============================================
// ROUTES
// ============================================

/**
 * GET / - Home Route
 * Renders the main form page where users can input their data
 */
app.get('/', (req, res) => {
  // Render the index.ejs template
  res.render('index', {
    title: 'Contact Form',
    pageHeading: 'Submit Your Information'
  });
});

/**
 * POST /submit - Form Submission Route
 * Handles form data submission and renders the result page
 */
app.post('/submit', (req, res) => {
  // Extract form data from request body
  const { name, email, message } = req.body;

  // Basic validation: Check if all fields are filled
  if (!name || !email || !message) {
    // If validation fails, re-render the form with an error message
    return res.render('index', {
      title: 'Contact Form',
      pageHeading: 'Submit Your Information',
      error: 'Please fill in all fields'
    });
  }

  // Create a timestamp for when the form was submitted
  const submittedAt = new Date().toLocaleString();

  // Render the result page with submitted data
  res.render('result', {
    title: 'Submission Successful',
    name: name,
    email: email,
    message: message,
    submittedAt: submittedAt
  });
});

/**
 * 404 Error Handler
 * Catches all undefined routes
 */
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><p>The page you are looking for does not exist.</p><a href="/">Go back to home</a>');
});

// ============================================
// START SERVER
// ============================================

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});
