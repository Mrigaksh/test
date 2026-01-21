// src/core/base.service.ts
export class BaseService<M> {
  constructor(protected model: any) {}

  create(data: any): Promise<M> {
    return this.model.create(data);
  }

  findAll(): Promise<M[]> {
    return this.model.find();
  }

  findById(id: string): Promise<M | null> {
    return this.model.findById(id);
  }

  updateById(id: string, data: any): Promise<M | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  deleteById(id: string): Promise<M | null> {
    return this.model.findByIdAndDelete(id);
  }
}
