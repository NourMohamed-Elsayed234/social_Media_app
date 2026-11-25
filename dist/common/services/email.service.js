"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_service_js_1 = require("../../config/env.service.js");
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: env_service_js_1.env.email,
        pass: env_service_js_1.env.appPassword
    }
});
const sendEmail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: "sara7a@gmail.com",
            to,
            subject,
            html,
        });
        console.log("email sent");
    }
    catch (error) {
        if (error instanceof Error) {
            console.log("email failed", error.message);
        }
        else {
            console.log("email failed", error);
        }
    }
};
exports.sendEmail = sendEmail;
