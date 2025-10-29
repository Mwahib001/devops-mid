import sql from './db.js';

async function testConnection() {
  console.log('Testing database connection...');
  try {
    const result = await sql`SELECT NOW() as current_time`;
    console.log('✅ Database connected successfully!');
    console.log('Current database time:', result[0].current_time);
    
    // Test table creation
    await sql`
      CREATE TABLE IF NOT EXISTS calculations (
        id SERIAL PRIMARY KEY,
        operation TEXT NOT NULL,
        result NUMERIC NOT NULL,
        timestamp TIMESTAMP DEFAULT NOW()
      )
    `;
    console.log('✅ Table created/verified successfully!');
    
    // Test inserting data
    const [newCalc] = await sql`
      INSERT INTO calculations (operation, result) VALUES ('10 + 5', 15) RETURNING *
    `;
    console.log('✅ Insert test successful:', newCalc);
    
    // Test reading data
    const allCalcs = await sql`SELECT * FROM calculations`;
    console.log('✅ Read test successful. Total records:', allCalcs.length);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Error details:', error);
    process.exit(1);
  }
}

testConnection();
