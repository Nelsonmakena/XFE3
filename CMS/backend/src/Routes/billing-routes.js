import express from "express";
import { checkBillingOficcer } from "../middlewares/auth";

const Router = express.Router();

Router.use(checkBillingOficcer);

export default Router;
