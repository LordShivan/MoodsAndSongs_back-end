const song = require('../models/allSongs.model');

const fetchSong = async(object)=>{
    // console.log("object:",object);
    
    try {
        const findSong = await song.find(object);
        if(findSong.length > 0){
            return true;
        }
        return false;
    } catch (error) {
        console.log("Error while fetching data:", error);
    }
}

const fetchAllSong = async()=>{
    const result = await song.find();
    return result;
}
module.exports = { fetchSong, fetchAllSong }


