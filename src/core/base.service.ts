import { Model } from "mongoose";

export class BaseService<T>{
    constructor(protected model : Model<T>){
        this.model = model
    }

    create(data : Partial<T>){
        return this.model.create(data)
    }

    findAll(filter = {}){
        return this.model.find(filter)
    }


    findById(id : string){
        return this.model.findById(id)
    }

    updateById(id : string , data : Partial <T>) {
        return this.model.findByIdAndUpdate(id , data , {new : true})
    }

    deleteById(id : string) {
        return this.model.findByIdAndDelete(id)
    }
}