import express from "express";
import { getAllNotes, creatNote, updateNote, deleteNote } from "../controllers/notesControllers.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", creatNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
