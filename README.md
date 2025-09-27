# JSON Formatter Tool

A web-based JSON formatter and validator tool built with Node.js and Express.

## Features

- Format and beautify JSON data
- Validate JSON syntax
- Minify JSON data
- Copy formatted JSON to clipboard
- Download formatted JSON as file
- Real-time error highlighting
- Modern, responsive UI

## Installation

1. Clone the repository:
```bash
git clone 
cd JSON-Formatter-Tool
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
JSON-Formatter-Tool/
├── src/
│   ├── app.js              # Main application entry point
│   ├── routes/
│   │   └── api.js          # API routes
│   └── utils/
│       └── jsonFormatter.js # JSON formatting utilities
├── public/
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   ├── js/
│   │   └── app.js          # Client-side JavaScript
│   └── index.html          # Main HTML page
├── tests/
│   └── jsonFormatter.test.js # Test files
├── package.json
├── .gitignore
└── README.md
```

## API Endpoints

- `POST /api/format` - Format JSON data
- `POST /api/validate` - Validate JSON data
- `POST /api/minify` - Minify JSON data

## Technologies Used

- Node.js
- Express.js
- HTML5/CSS3/JavaScript
- Jest (for testing)

## License

MIT License
