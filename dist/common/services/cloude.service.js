"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3Service = exports.S3Service = exports.s3GetFile = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const env_service_1 = require("../../config/env.service");
const multer_enum_1 = require("../enums/multer.enum");
const fs_1 = require("fs");
const lib_storage_1 = require("@aws-sdk/lib-storage");
const client_s3_2 = require("@aws-sdk/client-s3");
const util_1 = require("util");
const stream_1 = require("stream");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
exports.s3GetFile = (0, util_1.promisify)(stream_1.pipeline);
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
    async uploadLargeAsset({ storageKey = multer_enum_1.multerEnum.MemoryStorage, Bucket = env_service_1.env.AWS_BUCKET_NAME, path = "general", ACL = client_s3_1.ObjectCannedACL.private, file, contentType, partSize = 5, }) {
        const key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}-${file.originalname}`;
        const uploadFile = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket,
                Key: key,
                ACL,
                Body: storageKey === multer_enum_1.multerEnum.MemoryStorage
                    ? file.buffer
                    : (0, fs_1.createReadStream)(file.path),
                ContentType: file.mimetype || contentType,
            },
            partSize: partSize * 1024 * 1024,
        });
        uploadFile.on("httpUploadProgress", (progress) => {
            const percent = (progress.loaded / progress.total) * 100;
            console.log(`Upload progress: ${percent.toFixed(2)}%`);
        });
        await uploadFile.done();
        return key;
    }
    async getSAsset({ Bucket = env_service_1.env.AWS_BUCKET_NAME, Key }) {
        const image = new client_s3_2.GetObjectCommand({
            Bucket,
            Key
        });
        return await this.client.send(image);
    }
    async deleteAsset({ Bucket = env_service_1.env.AWS_BUCKET_NAME, Key }) {
        const image = new client_s3_2.DeleteObjectCommand({
            Bucket,
            Key
        });
        return await this.client.send(image);
    }
    async createPreSignedUrl({ Bucket = env_service_1.env.AWS_BUCKET_NAME, path = "general", Expires = 60 * 2, contentType, originalname }) {
        const key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}-${originalname}`;
        const command = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: key,
            ContentType: contentType
        });
        const url = await (0, s3_request_presigner_1.getSignedUrl)(this.client, command, { expiresIn: Expires });
        return url;
    }
}
exports.S3Service = S3Service;
exports.s3Service = new S3Service();
