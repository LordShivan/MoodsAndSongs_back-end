const express = require('express');
require('dotenv').config();
const cors = require('cors');
const connectdb = require('./src/config/db');
const songs = require('./src/routes/songs.routes');
const moodAndSong = require('./src/routes/mood.routes');


const app = express();
connectdb(); 

// Middleware 
const corsOptions = {
    origin: process.env.CLIENT_URL, // Allow only a specific origin
    // origin: '*',
    credentials: true  // Enable cookies and credentials
}
app.use(cors(corsOptions));  // Allow frontend to connect
app.use(express.json())  // Parse JSON requests
const PORT = process.env.PORT || 8000
console.log("data");

app.use('/api', songs, moodAndSong)
app.listen( PORT, ()=>{
    console.log(`=================================`);
    console.log(`      Server Started`);
    console.log(`      PORT : ${PORT}`);
    console.log(`=================================`);
})
