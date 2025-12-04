import { Router } from "express";
import { addFavorite, removeFavorite, getFavorites } from "../controllers/favoriteController.js";

const router = Router();

router.get("/:email", getFavorites);
router.post("/add", addFavorite);
router.post("/remove", removeFavorite);

export default router;
