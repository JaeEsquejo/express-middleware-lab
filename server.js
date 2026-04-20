const express = require('express');
const errorHandler = require('./errorMiddleware'); // Importing your custom file
const app = express();

app.use(express.json());

// Subtask 2.2: Demo Routes
app.get('/success', (req, res) => {
    res.json({ message: "Everything is working!" });
});

app.get('/error', (req, res) => {
    // Subtask 4.1: Throw Custom Error
    throw new Error("This is a manual error for testing!");
});

// Subtask 5.2: Handle 404 (Unknown Routes)
app.use((req, res, next) => {
    res.status(404);
    next(new Error(`Route not found - ${req.originalUrl}`));
});

// Subtask 3.2: Attach Middleware (MUST BE LAST)
app.use(errorHandler);

app.listen(5000, () => console.log("Server running on port 5000"));