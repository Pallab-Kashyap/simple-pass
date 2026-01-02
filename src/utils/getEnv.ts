import APIError from "./APIError.js";

const getEnv = (key: string) => {
    const value = process.env[key];
    if(!value){
        console.error(`ENV missing: key - ${key}`);
        throw APIError.internal(`ENV missing`)
    }
    return value
}

export default getEnv
