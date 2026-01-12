const axios = require('axios');
const song = require('../models/allSongs.model');
const { fetchSong, fetchAllSong } = require('../services/songs.services');

const songsFromJamendo = async(req, res)=>{
    try {
        const response = await axios.get(`${process.env.JAMENDO_BASE_URI}/v3.0/albums/tracks/`, {
            params: {
                client_id: process.env.JAMENDO_CLIENT_ID,
                format: 'json',
                limit: 50, // Get 50 songs
                order: 'popularity_week',
                include: 'musicinfo'
            }
        })
        // console.log("response:",response.data.results);
        const songsPromises = response.data.results.map(async(item, ind)=>{
            const findSong = await fetchSong({jamendoId: item.id}) // check whether data are exist or not.
            // console.log("findSong:",findSong);
            if(!findSong){
                if (!item.tracks || !item.tracks[0]) return undefined;
                const saveSong = {
                    jamendoId: item.id,
                    name: item.name,
                    artistName: item.artist_name,
                    duration: Number(item.tracks[0].duration),
                    audio: item.tracks[0].audio,
                    audioDownload: item.tracks[0].audiodownload,
                    image: item.image
                }
                return saveSong
            }
        })
        const songs = (await Promise.all(songsPromises)).filter(song => song !== undefined)
        console.log("songs:",songs);
        const allSongs = await song.insertMany(songs);
        console.log("allSongs:",allSongs);
        const data = await fetchAllSong();
        if(allSongs > 0){
            return res.status(200).json({
                data: allSongs
            })
        }else{
            return res.status(200).json({
                data: data
            })
        }
    } catch (error) {
        console.log("Error occured when fetch songs:",error);
        res.status(500).json({
            message: "internal server error",
            error: error.message
        })
    }
}

module.exports = { songsFromJamendo }