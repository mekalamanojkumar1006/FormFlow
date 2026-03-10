# Express Form Application with EJS

A simple Node.js application demonstrating HTML form handling, server-side rendering with EJS, and Express.js routing.

## 📋 Project Overview

This application demonstrates:
- HTML form creation and submission
- Server-side rendering using EJS templates
- Express.js server setup and routing
- Form data validation
- MVC-style folder structure
- POST/GET request handling

## 📁 Project Structure

```
project/
│
├── server.js              # Main server file with Express configuration and routes
├── package.json           # Project dependencies and scripts
│
├── views/                 # EJS template files (server-side rendered HTML)
│   ├── index.ejs         # Form page template
│   └── result.ejs        # Success/result page template
│
├── public/                # Static files (CSS, JS, images)
│   └── README.md         # Information about the public directory
│
└── README.md             # This file
```

## 🔧 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - `express` (v4.18.2) - Web framework
   - `ejs` (v3.1.9) - Template engine

## 🚀 Running the Application

### Start the server:
```bash
npm start
```

Or alternatively:
```bash
node server.js
```

### Access the application:
Open your browser and navigate to:
```
http://localhost:3000
```

### Stop the server:
Press `Ctrl+C` in the terminal

## 📝 How It Works

### 1. Server Setup (server.js)

The server is configured with:
- **Express middleware** for parsing form data and serving static files
- **EJS** as the view engine for server-side rendering
- **Routes** for handling GET and POST requests

### 2. Routes

#### GET / (Home Route)
- Renders the form page (`index.ejs`)
- Displays input fields for Name, Email, and Message

#### POST /submit (Form Submission)
- Receives form data
- Validates that all fields are filled
- Renders the result page (`result.ejs`) with submitted data
- If validation fails, re-renders the form with an error message

### 3. Templates

#### index.ejs
- Main form page
- Contains three input fields: Name, Email, Message
- Includes form validation and styling
- Displays error messages if validation fails

#### result.ejs
- Success page displayed after form submission
- Shows all submitted data in a formatted layout
- Includes timestamp of submission
- Provides buttons to submit another form or print the page

## 🎯 Features

### Form Validation
- Client-side HTML5 validation (required attributes)
- Server-side validation to ensure all fields are filled
- User-friendly error messages

### Server-Side Rendering
- Dynamic content rendered using EJS templates
- Data passed from server to views
- Conditional rendering for error messages

### Responsive Design
- Modern, clean UI with gradient backgrounds
- Responsive layout that works on all devices
- Smooth animations and transitions

### User Experience
- Clear feedback on form submission
- Option to submit another form
- Print functionality for submitted data

## 📚 Code Explanation

### Server Configuration

```javascript
// Parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as template engine
app.set('view engine', 'ejs');
```

### Rendering Templates

```javascript
// Render index.ejs with data
res.render('index', {
  title: 'Contact Form',
  pageHeading: 'Submit Your Information'
});
```

### Handling Form Data

```javascript
// Extract data from form submission
const { name, email, message } = req.body;

// Validate data
if (!name || !email || !message) {
  return res.render('index', {
    error: 'Please fill in all fields'
  });
}
```

## 🛠️ Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Template Engine:** EJS (Embedded JavaScript)
- **Styling:** Inline CSS (can be moved to external files in public/)

## 🔍 Testing the Application

1. **Test successful submission:**
   - Fill in all fields
   - Click "Submit Form"
   - Verify data is displayed correctly on result page

2. **Test validation:**
   - Leave one or more fields empty
   - Click "Submit Form"
   - Verify error message appears

3. **Test navigation:**
   - Click "Submit Another Form" button
   - Verify you're taken back to the form

## 🎨 Customization

### Changing Colors
Edit the CSS in the `<style>` tags of `index.ejs` and `result.ejs`

### Adding More Fields
1. Add input fields in `index.ejs`
2. Update the POST route in `server.js` to handle new fields
3. Display new fields in `result.ejs`

### Adding External CSS
1. Create a CSS file in the `public/` directory
2. Link it in your EJS templates:
   ```html
   <link rel="stylesheet" href="/style.css">
   ```

## 📖 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [EJS Documentation](https://ejs.co/)
- [Node.js Documentation](https://nodejs.org/docs/)

## 🤝 Contributing

This is a learning project. Feel free to:
- Add more features
- Improve styling
- Add database integration
- Implement email functionality

## 📄 License

This project is open source and available for educational purposes.

---

**Developed as a demonstration of Node.js, Express, and EJS fundamentals**
