
# Exam-Management

A React-based Assessment Management Application where candidates can:

- View available assessments
- Start an assessment
- Answer questions
- Submit responses
- View results

The project uses **React + Tailwind CSS + JSON Server (Mock API)**.

---

#  Project Setup Guide
  1. Download and Extract

    Download the ZIP file.

    Extract the ZIP file.

    Open the extracted folder.

2. Open the Project in VS Code

    

3. Open Terminal Inside VS Code:

 Make sure you are inside the project directory.

4.  Install Dependencies

   run: npm install or npm i
This installs all required project dependencies.

5. Install React Router
npm install react-router-dom


6. Install Axios
npm install axios


7. Install JSON Server (Mock Backend)
Option 1: Install Globally
npm install -g json-server
 
8.Install Tailwind CSS

Run:

npm install tailwindcss @tailwindcss/vite

check vite.config.js:
#------------
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
     tailwindcss(),
  ],
})
#-----------

Add this inside src/index.css:

 @import "tailwindcss";

 
 9.Run Mock Server on Port 8080

Make sure db.json exists in the root directory.

Run:

json-server --watch db.json --port 8080

If successful, you will see something like:

Resources
http://localhost:8080/assessments
http://localhost:8080/questions
http://localhost:8080/results
http://localhost:8080/attempts

If you see this → Backend is running correctly.

10. Open Second Terminal 

 
11.Run React Application

Since this project uses Vite, run:

npm run dev

You should see:

Local:   http://localhost:5173/
 
 
