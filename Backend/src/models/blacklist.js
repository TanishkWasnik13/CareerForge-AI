const mongoose = require("mongoose");

const blacklisTokenSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"Token is required to be added in blacklist"]
    },
},{
    timestamps:true
}
)

const tokenBlacklistModel = mongoose.model("blacklistTokens",blacklisTokenSchema);

module.exports = tokenBlacklistModel