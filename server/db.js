import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://postgres:admin@localhost:5432/bts_pizza'

export const pool = new Pool({
  connectionString,
})
