import { POSTGRES_URL } from "astro:env/server";
import postgres from "postgres";

const sql = postgres(POSTGRES_URL, { ssl: "require" });

export default sql;
