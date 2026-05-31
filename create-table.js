import { sql } from "./db.js";

    sql`
    CREATE TABLE IF NOT EXISTS videos (
      id text PRIMARY KEY ,
      title TEXT NOT NULL,
      description TEXT,
      duration INTEGER NULL
    )
  `
  console.log("Table created successfully")


