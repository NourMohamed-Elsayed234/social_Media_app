"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.gnerateToken = exports.gnerateNewAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_service_js_1 = require("../../config/env.service.js");
const error_exeption_js_1 = require("../exeptions/error.exeption.js");
const user_enum_js_1 = require("../enums/user.enum.js");
const gnerateNewAccessToken = (refereshtoken) => {
    let data = jsonwebtoken_1.default.decode(refereshtoken);
    if (!data) {
        throw new error_exeption_js_1.BadRequestException("invalid data");
    }
    let signature = "";
    let refreshSignature = "";
    let aud = "";
    switch (data.aud) {
        case "admin":
            signature = env_service_js_1.env.adminSignature;
            refreshSignature = env_service_js_1.env.adminRefreshSignature;
            aud = "admin";
            break;
        case "user":
            signature = env_service_js_1.env.UserSignature;
            refreshSignature = env_service_js_1.env.userRefreshSignature;
            aud = "user";
            break;
        default:
            break;
    }
    let decodeRefreashToken = jsonwebtoken_1.default.verify(refereshtoken, refreshSignature);
    let accesstoken = jsonwebtoken_1.default.sign({ id: decodeRefreashToken.id }, signature, { expiresIn: "30min", audience: aud });
    return { accesstoken };
};
exports.gnerateNewAccessToken = gnerateNewAccessToken;
const gnerateToken = (user) => {
    let signature = "";
    let refreshSignature = "";
    let aud = "";
    switch (user.role) {
        case user_enum_js_1.userEnum.admin:
            signature = env_service_js_1.env.adminSignature;
            refreshSignature = env_service_js_1.env.adminRefreshSignature;
            aud = "admin";
            break;
        case user_enum_js_1.userEnum.User:
            signature = env_service_js_1.env.UserSignature;
            refreshSignature = env_service_js_1.env.userRefreshSignature;
            aud = "user";
            break;
        default:
            break;
    }
    let accesstoken = jsonwebtoken_1.default.sign({ id: user._id }, signature, { expiresIn: "30min", audience: aud });
    let refereshtoken = jsonwebtoken_1.default.sign({ id: user._id }, refreshSignature, { expiresIn: "1y", audience: aud });
    return { accesstoken, refereshtoken };
};
exports.gnerateToken = gnerateToken;
