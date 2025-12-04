import axios from "axios";

const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export default axios.create({
  baseURL: base,
});
