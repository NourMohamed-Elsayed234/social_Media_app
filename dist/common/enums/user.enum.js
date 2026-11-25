"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerEnum = exports.userEnum = void 0;
var userEnum;
(function (userEnum) {
    userEnum[userEnum["User"] = 0] = "User";
    userEnum[userEnum["admin"] = 1] = "admin";
})(userEnum || (exports.userEnum = userEnum = {}));
var providerEnum;
(function (providerEnum) {
    providerEnum[providerEnum["System"] = 0] = "System";
    providerEnum[providerEnum["google"] = 1] = "google";
})(providerEnum || (exports.providerEnum = providerEnum = {}));
