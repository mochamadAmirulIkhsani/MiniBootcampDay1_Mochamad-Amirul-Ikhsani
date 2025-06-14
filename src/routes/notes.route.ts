import { Router } from "express";
import { title } from "process";
import {getNotes, storeNotes} from "../controller/notes.controller";

const router = Router();

router.get("/", getNotes);
router.post("/", storeNotes);

export default router;