import express from "express";
import multer from "multer";
import { previewCsv, confirmImport } from "../controllers/csv.controller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage()
});

router.post("/preview", upload.single("file"), previewCsv);
router.post("/confirm", confirmImport);

export default router;