import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
const url=process.env.MONGO_URI;
const dbName = 'ToDoDB';
const client = new MongoClient(url);
let db;
const connectToDB = async()=>{
        await client.connect();
         db = client.db(dbName);
    return db;
}
export default connectToDB;