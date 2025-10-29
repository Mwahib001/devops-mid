# Calculator Web Application

A semester-level web technologies project featuring a multi-page calculator application with full CRUD operations on the backend.

## 🚀 Features

- **Multi-page Web Application**: 4 pages (Home, Calculator, History, About)
- **Responsive Calculator**: Basic arithmetic operations (+, -, ×, ÷)
- **Calculation History**: Track all calculations with timestamps
- **Full CRUD Operations**: Create, Read, Update, Delete calculation records
- **RESTful API**: Complete backend API with Express.js
- **Modern UI**: Clean and responsive design
- **Keyboard Support**: Use keyboard for calculator operations

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3 (with Flexbox & Grid)
- Vanilla JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- Body-parser middleware

## 📁 Project Structure

```
calculator-project/
├── server.js                  # Express server with API routes
├── package.json               # Project dependencies
├── README.md                  # This file
└── public/                    # Frontend files
    ├── index.html            # Home page
    ├── calculator.html       # Calculator page
    ├── history.html          # History page
    ├── about.html            # About page
    ├── css/
    │   └── styles.css        # All styles
    └── js/
        ├── calculator.js     # Calculator logic
        └── history.js        # History management
```

## 📦 Installation

1. **Navigate to project folder**:
   ```powershell
   cd "d:\backup\documents\7\DEVOPS FOR CLOUD COMPUTING\mid-exam\calculator-project"
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

## 🎯 How to Run

### Method 1: Normal Mode
```powershell
npm start
```

### Method 2: Development Mode (with auto-restart)
```powershell
npm run dev
```

The application will start on **http://localhost:3001**

## 🌐 Pages

- **Home** (`/`): Landing page with features overview
- **Calculator** (`/calculator`): Perform calculations
- **History** (`/history`): View, edit, and delete calculation history
- **About** (`/about`): Project information and API documentation

## 🔌 API Endpoints

### CREATE - Add New Calculation
```
POST /api/calculations
Body: { "operation": "10 + 5", "result": 15 }
```

### READ - Get All Calculations
```
GET /api/calculations
```

### READ - Get Single Calculation
```
GET /api/calculations/:id
```

### UPDATE - Update Calculation
```
PUT /api/calculations/:id
Body: { "operation": "20 + 5", "result": 25 }
```

### DELETE - Delete Single Calculation
```
DELETE /api/calculations/:id
```

### DELETE - Clear All History
```
DELETE /api/calculations
```

## 🎮 Usage Guide

### Using the Calculator
1. Open **http://localhost:3001/calculator**
2. Click buttons or use keyboard to input numbers
3. Press operator buttons (+, -, *, /)
4. Press = or Enter to calculate
5. Result is automatically saved to history

### Managing History
1. Open **http://localhost:3001/history**
2. View all saved calculations
3. Click **Edit** to modify a calculation
4. Click **Delete** to remove a calculation
5. Click **Clear All** to remove all history

### Keyboard Shortcuts (Calculator)
- `0-9`: Input numbers
- `+, -, *, /`: Operators
- `Enter` or `=`: Calculate
- `Backspace`: Delete last digit
- `Escape` or `C`: Clear all

## 🧪 Testing the API

You can test the API using PowerShell:

```powershell
# Get all calculations
Invoke-RestMethod -Uri http://localhost:3001/api/calculations -Method Get

# Create new calculation
$body = @{
    operation = "15 + 25"
    result = 40
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3001/api/calculations -Method Post -Body $body -ContentType "application/json"

# Update calculation (replace :id with actual ID)
$body = @{
    operation = "20 + 30"
    result = 50
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3001/api/calculations/1 -Method Put -Body $body -ContentType "application/json"

# Delete calculation (replace :id with actual ID)
Invoke-RestMethod -Uri http://localhost:3001/api/calculations/1 -Method Delete
```

## 📝 CRUD Operations Demonstration

The application demonstrates all CRUD operations:

1. **CREATE**: When you perform a calculation, it's automatically saved
2. **READ**: View all calculations on the history page
3. **UPDATE**: Click edit button on any calculation to modify it
4. **DELETE**: Click delete button to remove individual calculations

## 🎓 Learning Objectives

This project demonstrates:
- Multi-page web application development
- Frontend-Backend communication
- RESTful API design
- CRUD operations
- DOM manipulation with JavaScript
- Responsive web design
- Express.js server setup
- Asynchronous JavaScript (async/await)
- Form handling and validation

## 🔧 Future Enhancements

- Add database (MongoDB/PostgreSQL) instead of in-memory storage
- Add user authentication
- Add scientific calculator functions
- Add calculation export (PDF/CSV)
- Add dark mode
- Add calculator themes

## 👨‍💻 Developer

Semester Project - Web Technologies Course  
Year: 2025

## 📄 License

This project is created for educational purposes.

---

**Enjoy calculating! 🧮**
