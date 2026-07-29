const express = require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const connectDB = require('./config/db');
const port = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/sports', require('./routes/sportRoutes'));
app.use('/api/sessions', require('./routes/sessionRoutes'));

// Start the server after attempting to connect to the database. This ensures
// the initial DB connection attempt has completed before handling requests,
// which avoids requests buffering while mongoose is still connecting.
const startServer = async () => {
	await connectDB();
	app.listen(port, () => console.log(`Server started on port ${port}`));
};

startServer();