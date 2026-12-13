"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(`./.env.${process.env.NODE_ENV}`) });
let port = process.env.PORT;
let databaseUri = process.env.DATABASE_URI;
let Salt = process.env.SALT_ROUND;
let mode = process.env.MODE;
let UserSignature = process.env.USER_SIGNATURE;
let userRefreshSignature = process.env.USER_REFRESH_SIGNATURE;
let adminSignature = process.env.ADMIN_SIGNATURE;
let adminRefreshSignature = process.env.ADMIN_REFRESH_SIGNATURE;
let email = process.env.EMIL;
let appPassword = process.env.APP_BASSWORD;
let redis_uri = process.env.REDIS_URI;
let webClintId = process.env.WEB_CLIENT_ID;
let AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
let AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;
let AWS_REGION = process.env.AWS_REGION;
let AWS_BUCKET_NAME = process.env.AWS_BUCKET_NAME;
let FIREBASE_SERVICE_ACCOUNT = process.env.FIREBASE_SERVICE_ACCOUNT;
exports.env = {
    port,
    databaseUri,
    Salt,
    mode,
    UserSignature,
    userRefreshSignature,
    adminSignature,
    adminRefreshSignature,
    email,
    appPassword,
    redis_uri,
    webClintId,
    AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY,
    AWS_REGION,
    AWS_BUCKET_NAME,
    FIREBASE_SERVICE_ACCOUNT
};
