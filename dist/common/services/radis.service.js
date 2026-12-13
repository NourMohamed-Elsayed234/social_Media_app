"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisConnection = exports.RadisService = void 0;
const env_service_1 = require("../../config/env.service");
const redis_1 = require("redis");
class RadisService {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({
            url: env_service_1.env.redis_uri
        });
        this.handelConniction();
    }
    handelConniction() {
        this.client.on("error", (error) => {
            console.log(error);
        });
    }
    connect() {
        this.client.connect();
        console.log("radis connected");
    }
    get(key) {
        return this.client.get(key);
    }
    set(key, value, EX) {
        return this.client.set(key, value, { EX: EX });
    }
    del(key) {
        return this.client.del(key);
    }
    incr(key) {
        return this.client.incr(key);
    }
    decr(key) {
        return this.client.decr(key);
    }
    ttl(key) {
        return this.client.ttl(key);
    }
    expire(key, seconds) {
        return this.client.expire(key, seconds);
    }
    async sAdd(key, value) {
        return await this.client.sAdd(key, value);
    }
    async sRem(key, value) {
        return await this.client.sRem(key, value);
    }
    async sMembers(key) {
        return await this.client.sMembers(key);
    }
    async sCard(key) {
        return await this.client.sCard(key);
    }
}
exports.RadisService = RadisService;
exports.redisConnection = new RadisService();
