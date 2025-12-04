import { Router } from "express";
import { getPokemons, getPokemon } from "../controllers/pokemonController.js";

const router = Router();

router.get("/", getPokemons);
router.get("/:name", getPokemon);

export default router;
