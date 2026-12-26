const multer = require("multer")

const storage = multer.memoryStorage()

const upload = multer({
    storage: storage,
    limits:{
        fileSize: 1024*1024 * 10 // means Ur express server read file size max to 10MB.
    }
})

module.exports = upload