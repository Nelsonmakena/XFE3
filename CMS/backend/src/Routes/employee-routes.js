import express from "express";

import { authenticate, checkEmployee } from "../middlewares/auth.js";
import BillingRoutes from "./billing-routes.js";
import ReceptionRoutes from "./reception-routes.js";

const Router = express.Router();

Router.use(authenticate, checkEmployee);

Router.use("/billing", BillingRoutes);

Router.use("/reception", ReceptionRoutes);

export default Router;
