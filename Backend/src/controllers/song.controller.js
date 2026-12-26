const id3 = require("node-id3")
const storageService = require("../services/storage.service");
const songModel = require("../models/song.model");

async function uploadSong(req, res) {

    // console.log(req.file) // file buffer gives by upload.middleware 

    const songBuffer = req.file.buffer;

    const {mood} = req.body


//     Aik song ka audio ka sath kafi cheezan hote hn, like poster, artisit name , duaration etc, but directly inko read nai kia jata is ka lia hme aik package ki need hote ha , npm i node-id3
// is package ki help jo song ki file haamra server recive kr raha ha, iski tamam detail read kr skahte h.
    const tags = id3.read(songBuffer)
    // console.log(tags)



    // Is ma pahle song imageKit ma upload ho ga than is ka bad imagekit ma poster upload ho ga, therfore it is time taken,  So we need to optimize it
    // const songFile = await storageService.uploadFile({
    //   buffer: songBuffer,
    //   filename: tags.title + ".mp3",
    //   folder: "moodify/songs"
    // })

    // const posterFile = await storageService.uploadFile({
    //     buffer: tags.image.imageBuffer,
    //     filename: tags.title + ".jpeg",
    //     folder: "moodify/posters"
    // })
    
    // for optimization we use here is Promise.all this upload song and poster to imageKit parallel
    const [songFile, posterFile] = await Promise.all([

        storageService.uploadFile({
      buffer: songBuffer,
      filename: tags.title + ".mp3",
      folder: "moodify/songs"
        }),

        storageService.uploadFile({
        buffer: tags.image.imageBuffer,
        filename: tags.title + ".jpeg",
        folder: "moodify/posters"
        })  
    ])


    const song = await songModel.create({
        url: songFile.url,
        posterUrl: posterFile.url,
        title: tags.title,
        mood
    })


    res.status(201).json({
            message: "Song created successfully",
            song
    })





}


async function getSong(req, res) {

    const {mood} = req.query //an object that contains query parameters sent through the URL by the frontend or client.

    const song = await songModel.findOne({mood})

    res.status(200).json({
        message: "Song fetched successfully",
        song
    })
}




module.exports = {
    uploadSong,
    getSong
}