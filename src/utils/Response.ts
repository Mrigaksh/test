import { Response } from "express";

export const okresponse = (res: Response, data?: any, message = "OK") => {
  return res.status(200).json({
    status: "success",
    message,
    data,
  });
};

export const createdresponse = (
  res: Response,
  data?: any,
  message = "Resource Created Successfully"
) => {
  return res.status(201).json({
    status: "success",
    message,
    data,
  });
};

export const badrequestresponse = (
  res: Response,
  data?: any,
  message = "Bad Request"
) => {
  return res.status(400).json({
    status: "error",
    message,
    data,
  });
};

export const unauthorizedresponse = (
  res: Response,
  data?: any,
  message = "Unauthorized Access"
) => {
  return res.status(401).json({
    status: "error",
    message,
    data,
  });
};

export const notfoundresponse = (
  res: Response,
  data?: any,
  message = "Resource not found"
) => {
  return res.status(404).json({
    status: "error",
    message,
    data,
  });
};

export const servererrorresponse = (
  res: Response,
  data?: any,
  message = "Internal Server error"
) => {
  res.status(500).json({
    status: "error",
    message,
    data,
  });
};
