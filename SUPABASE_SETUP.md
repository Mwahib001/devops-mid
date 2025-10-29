# Supabase Database Setup Instructions

## Step 1: Create a Supabase Project
1. Go to https://supabase.com
2. Sign in or create an account
3. Click "New Project"
4. Fill in the details:
   - Name: calculator-app
   - Database Password: (choose a secure password)
   - Region: (select closest to you)
5. Wait for the project to be created (1-2 minutes)

## Step 2: Get Your Connection String
1. In your Supabase dashboard, go to **Settings** → **Database**
2. Scroll down to **Connection String**
3. Select **URI** format
4. Copy the connection string (it will look like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxx.supabase.co:5432/postgres
   ```

## Step 3: Update db.js
Replace the connection string in `db.js` with your actual connection string:

```javascript
const connectionString = 'YOUR_CONNECTION_STRING_HERE'
```

OR create a `.env` file:
```
DATABASE_URL=YOUR_CONNECTION_STRING_HERE
```

## Step 4: Install dotenv (if using .env file)
```bash
npm install dotenv
```

Then add to the top of server.js:
```javascript
import 'dotenv/config'
```

## Step 5: Restart the Server
```bash
npm start
```

The database will connect automatically and create the required table!
