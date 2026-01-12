const Mood = require('../models/mood.model');

const fetchMood = async()=>{
    const result = await Mood.find({}).populate("song");
    console.log("result in services:",result);
    
    return result;
}

const fetchSongByMoodID = async(id)=>{
    const result = await Mood.findById(id).populate("song");
    return result;
}
module.exports = { fetchMood, fetchSongByMoodID }


