const express = require('express');
const router = express.Router();
const { songsFromJamendo } = require('../controller/songsFromJamendo.controller')


router.get(`/seed`, songsFromJamendo);
// router.get(`/seed`, songsFromJamendo);

module.exports = router;
