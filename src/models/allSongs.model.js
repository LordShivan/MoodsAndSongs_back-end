const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
    jamendoId: {
        type: String,
        required: true,
        unique: true // Each song should have unique Jamendo ID
    },
    name: {
        type: String,
        required: true
    },
    artistName: {
        type: String,
        required: true
    },
    albumName: {
        type: String,
    },
    duration: {
        type: Number, // in seconds
        required: true
    },
    audio: {
        type: String, // URL to audio file
        required: true
    },
    audioDownload: {
        type: String
    },
    image: {
        type: String // URL to album image
    },
    releaseDate: {
        type: String
    },
    genre: {
        type: String
    },
    playCount: {
        type: Number,
        default: 0
    }
    }, {
        timestamps: true // Automatically adds createdAt and updatedAt
    }
)

const AllSong = mongoose.model('song', songSchema);
module.exports = AllSong;