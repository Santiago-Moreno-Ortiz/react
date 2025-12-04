import express from "express";
import cors from "cors";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";


import authRoutes from "./routes/authRoutes.js";
import pokemonRoutes from "./routes/pokemonRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const usersPath = path.join(__dirname, "data", "users.json");

const readUsers = async () => {
  try {
    return await fs.readJson(usersPath);
  } catch {
    return [];
  }
};

const saveUsers = async (data) => {
  await fs.writeJson(usersPath, data, { spaces: 2 });
};

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const users = await readUsers();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Credenciales incorrectas" });
  }

  res.json({ message: "Login correcto", user });
});

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const users = await readUsers();

  const exists = users.some((u) => u.email === email);

  if (exists) {
    return res.status(400).json({ message: "El usuario ya existe" });
  }

  const newUser = {
    id: Date.now(),
    email,
    password,
  };

  users.push(newUser);
  await saveUsers(users);

  res.json({ message: "Usuario registrado", newUser });
});

// Rutas
app.use("/auth", authRoutes);
app.use("/pokemon", pokemonRoutes);
app.use("/favorites", favoriteRoutes);

app.listen(4000, () => {
  console.log("🕷️Backend corriendo en http://localhost:4000");
});
