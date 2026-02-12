const mongoose = require('mongoose');

const mongo_url = process.env.MONGO_DB_URL;

mongoose.connect(mongo_url)
.then(()=> {
    console.log("mongoDB connected...");
}).catch((err) => {
    console.log("MongoDb connection error", err);
})

