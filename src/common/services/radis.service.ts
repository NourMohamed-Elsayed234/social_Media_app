import { env } from "../../config/env.service"

import { createClient, type RedisClientType } from "redis"


export class RadisService {
    private client : RedisClientType
    constructor(){
        this.client = createClient({
        url:env.redis_uri
        })
        this.handelConniction()
    }

    handelConniction(){
        this.client.on("error",(error)=>{
          console.log(error)
        })
    }
    connect(){
        this.client.connect()
        console.log("radis connected")
    }
    get (key:string){
   return this.client.get(key)
  }
   set (key:string,value:string,EX:number){
   return this.client.set(key,value,{EX:EX})
}
    del (key:string){
    return this.client.del(key)
}
     incr (key:string){
     return this.client.incr(key)
}
      decr (key:string){
      return this.client.decr(key)
}
     ttl (key:string){
     return this.client.ttl(key)
}
     expire (key:string,seconds: number){
     return this.client.expire(key,seconds)
}
async sAdd(key: string, value: string) {
    return await this.client.sAdd(key, value);
}

async sRem(key: string, value: string) {
    return await this.client.sRem(key, value);
}

async sMembers(key: string) {
    return await this.client.sMembers(key);
}

async sCard(key: string) {
    return await this.client.sCard(key);
}
}
 export const redisConnection = new RadisService()
