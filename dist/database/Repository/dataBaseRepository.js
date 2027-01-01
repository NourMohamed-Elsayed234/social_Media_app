"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataBaseRepository = void 0;
class dataBaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    create(data) {
        return this.model.create(data);
    }
    findOne({ filter, select, populate, }) {
        let query = this.model.findOne(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    findAll({ filter, select, populate, options }) {
        let query = this.model.find(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        if (options) {
            query = query.setOptions(options);
        }
        return query;
    }
    findById({ id, select, populate }) {
        let query = this.model.findById(id);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    update({ filter, update, options = { new: true, runValidators: true } }) {
        return this.model.findOneAndUpdate(filter, update, options);
    }
    async updateMany({ filter, update, options, }) {
        return await this.model.updateMany(filter, update, options).exec();
    }
    delete({ filter, }) {
        return this.model.findOneAndDelete(filter);
    }
}
exports.dataBaseRepository = dataBaseRepository;
