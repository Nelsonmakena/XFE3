import express from "express";
import { findPatient } from "../controllers/patient";

const Router = express.Router();

//searching for a patient
Router.get("/patient", findPatient);

export default Router;
