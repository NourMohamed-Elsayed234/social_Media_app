import { ClientSession, MongooseUpdateQueryOptions, QueryOptions, UpdateWriteOpResult } from "mongoose";
import { HydratedDocument, Model, PopulateOption, PopulateOptions, QueryFilter, UpdateQuery } from "mongoose";




export class dataBaseRepository<TRow>{
    private readonly model:Model<TRow>
    constructor( model:Model<TRow>){
        this.model = model
    }

    create(data:TRow):Promise<TRow>{
        return this.model.create(data)
    }
    findOne({
        filter,
        select,
        populate,
    }:{
       filter:QueryFilter<TRow> ,
       select?:string,
       populate?:PopulateOptions | PopulateOptions[]| undefined,
    }):Promise<HydratedDocument<TRow> |null>{
        let query = this.model.findOne(filter)
        if(select){
            query = query.select(select)
        }
        if(populate){
            query = query.populate(populate)
        }
        
        return query
    }

    findAll({
        filter,
        select,
        populate,
        options
    }:{
       filter:QueryFilter<TRow> ,
       select?:string,
       populate?:PopulateOptions | PopulateOptions[]| undefined,
    options?:QueryOptions<TRow>
    }){
        let query = this.model.find(filter)
        if(select){
            query = query.select(select)
        }
        if(populate){
            query = query.populate(populate)
        }
        if(options){
            query = query.setOptions(options)
        }
        return query
    }

    findById({
        id,
        select,
        populate
    }:{
       id:string,
       select?:string,
       populate?:PopulateOptions | PopulateOptions[]| undefined
    }):Promise<HydratedDocument<TRow> |null>{
        let query = this.model.findById(id)
        if(select){
            query = query.select(select)
        }
        if(populate){
            query = query.populate(populate)
        }
        return query
    }

    update({
        filter,
        update,
        options = { new: true, runValidators: true }
    }:{
       filter:QueryFilter<TRow>,
       update?:UpdateQuery<TRow>,
       options?:QueryOptions<TRow>
    }):Promise<HydratedDocument<TRow> |null>{
        return  this.model.findOneAndUpdate(filter,update,options)    
    }

  async updateMany({
  filter,
  update,
  options,
}: {
  filter: QueryFilter<TRow>;
  update: UpdateQuery<TRow>;
  options?: MongooseUpdateQueryOptions<TRow> & { session?: ClientSession };
}): Promise<UpdateWriteOpResult> {
  return await this.model.updateMany(filter, update, options).exec();
}



delete({
  filter,
}: {
  filter: QueryFilter<TRow>;
}): Promise<HydratedDocument<TRow> | null> {
  return this.model.findOneAndDelete(filter);
}
}


