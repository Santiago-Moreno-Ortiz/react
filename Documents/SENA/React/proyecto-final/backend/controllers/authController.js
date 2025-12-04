import fs from "fs-extra";

const USERS_PATH = "./backend/data/users.json";

export async function register(req, res) {
  const { username, email, password } = req.body;

  const users = await fs.readJSON(USERS_PATH);

  const exists = users.find((u) => u.email === email);
  if (exists)
    return res.status(400).json({ error: "El usuario ya existe" });

  users.push({ username, email, password });

  await fs.writeJSON(USERS_PATH, users, { spaces: 2 });

  res.json({ message: "Registrado correctamente" });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const users = await fs.readJSON(USERS_PATH);

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user)
    return res.status(400).json({ error: "Credenciales incorrectas" });

  res.json({
    message: "Login exitoso",
    user: { username: user.username, email: user.email }
  });
}
    