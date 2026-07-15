const app = require("./src/app");
const ConnectDB = require("./src/config/database");
require("dotenv").config();

ConnectDB();

app.listen(3000,()=>{
    console.log(`Server running on port http://localhost:${3000}`);
})