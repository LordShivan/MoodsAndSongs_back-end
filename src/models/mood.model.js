const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
    name: { type: String, require: true },
    song: [{ type: mongoose.SchemaTypes.ObjectId, ref: "song" }]
})

const Mood = mongoose.model('mood', moodSchema)
module.exports = Mood
