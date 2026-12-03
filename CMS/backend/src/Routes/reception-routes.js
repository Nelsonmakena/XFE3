import express from "express";
import { newPatient } from "../controllers/patient";

const Router = express.Router();

// add new patient
Router.put("/patient", newPatient);

export default Router;
