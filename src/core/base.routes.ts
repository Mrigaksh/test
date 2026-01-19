import { Router } from "express";

export class BaseRoute {
  router: Router;

  constructor(controller: any, authenticate?: any) {
    this.router = Router();

    if (authenticate) {
      this.router.post("/", authenticate, controller.create);
      this.router.get("/", authenticate, controller.getAll);
      this.router.get("/:id", authenticate, controller.getOne);
      this.router.patch("/:id", authenticate, controller.update);
      this.router.delete("/:id", authenticate, controller.delete);
    } else {
      this.router.post("/", controller.create);
      this.router.get("/", controller.getAll);
      this.router.get("/:id", controller.getOne);
      this.router.patch("/:id", controller.update);
      this.router.delete("/:id", controller.delete);
    }
  }
}
