"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_service_js_1 = require("../../config/env.service.js");
const error_exeption_js_1 = require("../exeptions/error.exeption.js");
const radis_service_js_1 = require("../services/radis.service.js");
const auth = async (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            throw new error_exeption_js_1.BadRequestException("token is not found");
        }
        const [flag, token] = req.headers.authorization.split(" ");
        if (!token) {
            throw new error_exeption_js_1.BadRequestException("token is not found");
        }
        switch (flag) {
            case "Basic":
                const basicData = Buffer.from(token, "base64").toString();
                console.log(basicData);
                let [email, password] = basicData.split(":");
                break;
            case "Bearer": {
                const isBlacklisted = await radis_service_js_1.redisConnection.get(`blacklist:${token}`);
                if (isBlacklisted) {
                    throw new error_exeption_js_1.BadRequestException("Token is revoked or expired. Please sign in again.");
                }
                const decoded = jsonwebtoken_1.default.decode(token);
                let signature;
                switch (decoded?.aud) {
                    case "user":
                        signature = env_service_js_1.env.UserSignature;
                        break;
                    case "admin":
                        signature = env_service_js_1.env.adminSignature;
                        break;
                    default:
                        throw new error_exeption_js_1.BadRequestException("invalid audience");
                }
                const verified = jsonwebtoken_1.default.verify(token, signature);
                req.userId = (verified.id || verified._id);
                break;
            }
            default:
                throw new error_exeption_js_1.BadRequestException("invalid token type");
        }
        next();
    }
    catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        }
        next(err);
    }
};
exports.auth = auth;
