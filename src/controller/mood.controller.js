const mood = require('../models/mood.model');
const { fetchMood, fetchSongByMoodID } = require('../services/mood.services')

const createMood = async(req, res)=>{
    console.log("req.body:",req.body);
    try {
        const newMood = new mood(req.body);
        await newMood.save()
        
        res.status(200).json({
            message: "Successfully created."
        })
        
    } catch (error) {
        console.log("error when create:",error);
        res.status(500).json({
            error: error.message
        })
    }
}

const updateMood = async(req, res)=>{
    const id = req.params.id
    console.log("req.body:",req.body);
    try {
        const updatedMood = await mood.findByIdAndUpdate(
            id,  // ID from URL
            req.body, // new data
            { new: true } // retuen new value
        );
        if (!updatedMood) {
            return res.status(404).json({ message: "Mood not found" });
        }
        res.status(200).json({
            message: "Successfully Updated."
        })
        
    } catch (error) {
        console.log("error when update the mood:",error);
        res.status(500).json({
            error: error.message
        })
    }
}

const deleteMood = async(req, res)=>{
    const id = req.params.id
    try {
        const deletedMood = await mood.findByIdAndDelete(id);
        console.log("deletedMood:",deletedMood);
        
        if (!deletedMood) {
            return res.status(404).json({ message: "Mood not found" });
        }
        const getRestOfMood = await fetchMood()
        res.status(200).json({
            data: getRestOfMood,
            message: "Successfully Deleted."
        })
        
    } catch (error) {
        console.log("error when delete the mood:",error);
        res.status(500).json({
            error: error.message
        })
    }
}

const getAllMoods = async(req, res)=>{
    try {
        const result = await fetchMood();
        console.log("result:",result);
        
        res.status(200).json({
            data: result,
        })
    } catch (error) {
        console.log("error when get data from mood:",error);
        res.status(500).json({
            error: error.message
        })
    }
}

const getSongsByMood = async(req, res)=>{
    console.log("req.params.id:",req.params.id);
    
    const id = req.params.id;
    try {
        const result = await fetchSongByMoodID(id);
        // console.log("result:",result);
        
        res.status(200).json({
            data: result,
        })
    } catch (error) {
        console.log("error when get data from mood:",error);
        res.status(500).json({
            error: error.message
        })
    }
}

module.exports = { createMood, updateMood, getAllMoods, deleteMood, getSongsByMood }

