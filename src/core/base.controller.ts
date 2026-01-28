import { Request, Response } from "express";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  notfoundresponse,
  servererrorresponse,
} from "../utils/Response";
import { BaseService } from "./base.service";

export class BaseController<T extends BaseService<any>> {
  protected service: T;

  constructor(ServiceClass: new () => T) {
    this.service = new ServiceClass();
  }

  create = async (req: Request, res: Response) => {
    try {
      const item = await this.service.create(req.body);
      return createdresponse(res, item, "Created");
    } catch (err) {
      return servererrorresponse(res);
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const items = await this.service.findAll();
      return okresponse(res, items, "Fetched");
    } catch {
      return servererrorresponse(res);
    }
  };

  getOne = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      if (!id || Array.isArray(id)) {
        return badrequestresponse(res, null, "Invalid ID");
      }
      const item = await this.service.findById(id);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Fetched");
    } catch {
      return servererrorresponse(res);
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      console.log("Update")
      const id = req.params.id;
      if (!id || Array.isArray(id)) {
        return badrequestresponse(res, null, "Invalid ID");
      }
      const item = await this.service.updateById(id, req.body);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Updated");
    } catch {
      return servererrorresponse(res);
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      if (!id || Array.isArray(id)) {
        return badrequestresponse(res, null, "Invalid ID");
      }
      const item = await this.service.deleteById(id);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Deleted");
    } catch {
      return servererrorresponse(res);
    }
  };
}
