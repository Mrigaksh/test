import { Request, Response } from "express";
import {
  okresponse,
  createdresponse,
  badrequestresponse,
  notfoundresponse,
  servererrorresponse,
} from "../utils/Response";

export class BaseController<T> {
  constructor(protected service: any) {}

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
      const item = await this.service.findById(req.params.id);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Fetched");
    } catch {
      return servererrorresponse(res);
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const item = await this.service.updateById(req.params.id, req.body);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Updated");
    } catch {
      return servererrorresponse(res);
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const item = await this.service.deleteById(req.params.id);
      if (!item) return notfoundresponse(res, null, "Not found");
      return okresponse(res, item, "Deleted");
    } catch {
      return servererrorresponse(res);
    }
  };
}
