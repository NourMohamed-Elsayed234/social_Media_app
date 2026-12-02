"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3Service = exports.S3Service = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const env_service_1 = require("../../config/env.service");
const multer_enum_1 = require("../enums/multer.enum");
const fs_1 = require("fs");
class S3Service {
    client;
    constructor() {
        this.client = new client_s3_1.S3Client({
            region: env_service_1.env.AWS_REGION,
            credentials: {
                accessKeyId: env_service_1.env.AWS_ACCESS_KEY_ID,
                secretAccessKey: env_service_1.env.AWS_SECRET_ACCESS_KEY
            }
        });
    }
    async uploadFile({ storageKey = multer_enum_1.multerEnum.DiskStorage, Bucket = env_service_1.env.AWS_BUCKET_NAME, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, contentType }) {
        const key = `socialMedia ${file.originalname}`;
        const command = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body: storageKey === multer_enum_1.multerEnum.MemoryStorage ? file.buffer : (0, fs_1.createReadStream)(file.path),
            ContentType: file.mimetype || contentType
        });
        await this.client.send(command);
        return key;
    }
}
exports.S3Service = S3Service;
exports.s3Service = new S3Service();
