import postgres from 'postgres'

// Supabase pooler connection string with password admin@123
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres.hqaynspcvzorddzmtiio:admin%40123@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres'
const sql = postgres(connectionString, {
  max: 10,
  idle_timeout: 20,
  connect_timeout: 30
})

export default sql