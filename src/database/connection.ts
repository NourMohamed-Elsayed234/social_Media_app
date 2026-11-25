import mongoose from "mongoose"
import { env } from "../config/env.service"




export const dataBaseConnection =()=>{
 mongoose.connect(env.databaseUri).then(()=>{
    console.log("dataBase connected")
 }).catch((error)=>{
  console.log(error)
 })
}
