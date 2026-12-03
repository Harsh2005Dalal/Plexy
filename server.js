import "dotenv/config";
import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
import { testAi } from "./src/services/ai.services.js";
connectToDB();

testAi();

app.listen(3000, ()=>{
    console.log("Server is running at 3000");
})