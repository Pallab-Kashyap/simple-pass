import app from "./app.js";
import getEnv from "./utils/getEnv.js";

const PORT = getEnv('PORT')

async function startServer(){
    app.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`))
}

startServer()
