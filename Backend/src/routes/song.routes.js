const express = require("express")
const songController = require("../controllers/song.controller")
const upload = require("../middlewares/upload.middleware")

const router = express.Router()

// upload song and poster
router.post("/", upload.single("song"), songController.uploadSong)

// Give song by given mood
router.get("/", songController.getSong)

module.exports = router  