const express = require('express');
const router = express.Router();
const { createMood, getAllMoods, updateMood, deleteMood, getSongsByMood } = require('../controller/mood.controller') 

router.get('/get_all_moods_data', getAllMoods)
router.get('/get_song_by_moods/:id', getSongsByMood)
router.post('/create_mood', createMood)
router.put('/create_mood/:id', updateMood)
router.delete('/create_mood/:id', deleteMood)

module.exports = router