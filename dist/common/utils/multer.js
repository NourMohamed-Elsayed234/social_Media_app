"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_enum_1 = require("../enums/multer.enum");
const os_1 = require("os");
console.log((0, os_1.tmpdir)());
const upload = ({ storagekey = multer_enum_1.multerEnum.DiskStorage }) => {
    const storage = storagekey == multer_enum_1.multerEnum.MemoryStorage ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination: (req, file, cb) => {
            cb(null, (0, os_1.tmpdir)());
        },
        filename: (req, file, cb) => {
            let uniqueName = `${Date.now()}-${file.originalname}`;
            cb(null, uniqueName);
        }
    });
    const fileFilter = (req, file, cb) => {
        if (file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/jpg") {
            cb(null, true);
        }
        else {
            cb(null, false);
        }
    };
    return (0, multer_1.default)({ storage, fileFilter });
};
exports.upload = upload;
