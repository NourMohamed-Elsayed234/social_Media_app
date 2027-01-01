"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.UserSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const user_enum_1 = require("../../common/enums/user.enum");
const user_enum_2 = require("../../common/enums/user.enum");
exports.UserSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        require: function () {
            return this.provider === user_enum_2.providerEnum.System;
        }
    },
    isVarified: {
        type: Boolean,
        default: false
    },
    phone: {
        type: Number
    },
    age: {
        type: Number
    },
    role: {
        type: Number,
        enum: user_enum_1.userEnum,
        default: user_enum_1.userEnum.User
    },
    bio: {
        type: String,
        default: "",
    },
    avatar: {
        type: String,
        required: false,
    },
    followers: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "user",
            default: [],
        },
    ],
    following: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "user",
            default: [],
        },
    ],
    isPrivate: {
        type: Boolean,
        default: false
    },
    provider: {
        type: String,
        enum: user_enum_2.providerEnum,
        default: user_enum_2.providerEnum.System
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    }
});
exports.UserSchema.pre(/^find/, function () {
    const query = this;
    const filter = query.getFilter();
    if (filter.includeDeleted === true) {
        delete filter.includeDeleted;
        return;
    }
    query.where({ isDeleted: { $ne: true } });
});
exports.UserModel = mongoose_1.default.model("user", exports.UserSchema);
