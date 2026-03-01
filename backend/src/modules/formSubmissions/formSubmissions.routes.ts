import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { formSubmissionsController } from "./formSubmissions.controller";

const router = Router();

router.post("/connect-with-us", (req, res) => formSubmissionsController.createConnectWithUs(req, res));
router.post("/contact", (req, res) => formSubmissionsController.createContact(req, res));
router.post("/partners", (req, res) => formSubmissionsController.createPartner(req, res));
router.get("/", authenticate, (req, res) => formSubmissionsController.getAll(req, res));

export default router;
