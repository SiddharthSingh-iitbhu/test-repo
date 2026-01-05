const mongoose = require("mongoose")

const Schema = mongoose.Schema;
const ObjectID = mongoose.ObjectID;

const Player= new Schema({
    email: {type: String, unique: true},
    password: String,    
})
const PlayerModel=mongoose.model("players",Player);
module.exports={
    PlayerModel,
};