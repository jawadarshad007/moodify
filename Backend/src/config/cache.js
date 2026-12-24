const Redis = require("ioredis")

const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD
})


// this run when server connected to Redis
redis.on("connect", ()=>{
    console.log("Server is connnected to redis")
})

//  this run when their is error while server connecting to Redis
redis.on("error", (err)=>{
    console.log(err)
})

module.exports = redis