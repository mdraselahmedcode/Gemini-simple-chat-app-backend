const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const chatRouter = require('./routes/chatRouter');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const corsOption = {
  origin: [
    'exp://192.168.0.103:8081', 
    'http://localhost:8081',
    'http://localhost:3000', // Add localhost for web
  ],
  credentials: true
};

app.use(cors(corsOption));

app.use('/api/chat', chatRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
