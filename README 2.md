🧩 CSE3CWA Assignment 2 – Muqtada Al-Abbooda (21611156)
📘 Project Title

**Muqtada’s Tabs Builder**

This project is a Next.js web application that enables users to generate accessible, tabbed HTML content suitable for embedding in Moodle or similar platforms.
It was developed for CSE3CWA – Cloud-Based Web Applications at La Trobe University.

**🧠 Features Implemented**
🧩 Core Front-End

Built with Next.js (15.4, TypeScript) and React functional components

Dynamic Tabs Builder: create up to 15 tabs with editable headings and content

Light / Dark theme toggle using CSS variables

Hamburger menu for mobile navigation

Persistent storage via Cookies + LocalStorage

Accessibility: full ARIA roles + keyboard navigation

Additional modules: Escape Room, Coding Races, Court Room, Feedback API

Breadcrumb navigation and responsive layout

**⚙️ Technologies Used**
Area	Technology
Frontend	Next.js 15.4 • React • TypeScript
Styling	Global CSS / CSS Modules
Accessibility	ARIA roles • Keyboard events • Semantic HTML
Data Layer	Prisma ORM ( SQLite database )
API Routes	Next.js server components (/app/api/feedback, /app/api/score)
Containerization	Docker (Node 18-alpine base image)
Version Control	Git / GitHub
Deployment	Localhost via Docker or npm

**🧪 Running the App Locally (Non-Docker)**
# Install dependencies
npm install

# Start the Next.js dev server
npm run dev


Then open ➡ http://localhost:3000

🐳 Running the App with Docker
# Build the image
docker build -t cwa-assignment .

# Run the container and expose port 3000
docker run --name cwa -p 3000:3000 -e HOST=0.0.0.0 cwa-assignment


Visit ➡ http://localhost:3000

# Stop and remove the container when finished
docker stop cwa && docker rm cwa


✅ Docker Evidence
Screenshots provided show the build process, running container, and application in browser.

🗄️ Database & Prisma Setup
# Install Prisma and Client
npm i -D prisma
npm i @prisma/client

# Initialize Prisma with SQLite
npx prisma init --datasource-provider sqlite

# Apply schema and generate client
npx prisma migrate dev --name init_feedback
npx prisma generate

# (Optional) Open Prisma Studio
npx prisma studio

**🧾 Schema (models)**
model Feedback {
  id          Int      @id @default(autoincrement())
  text        String
  createdAt   DateTime @default(now())
}

model Score {
  id          Int      @id @default(autoincrement())
  player      String?
  seconds     Int
  createdAt   DateTime @default(now())
  @@index([seconds])
}

**🔗 API Endpoints**
📍 Feedback API (/app/api/feedback/route.ts)

GET → Returns all feedback

POST → Creates a new feedback record

Example POST body:

{ "text": "hello api" }

📍 Score API (/app/api/score/route.ts)

GET → Returns top 10 fastest players

POST → Saves a player name and time (seconds)

**🧱 Project Structure Overview**
cwa-assignment1/
 ├── app/
 │   ├── components/ (Header, Footer, TabsBuilder, etc.)
 │   ├── escape-room/ (Timer.tsx, SaveResults.tsx)
 │   ├── api/
 │   │   └── feedback/route.ts
 │   │   └── score/route.ts
 │   ├── layout.tsx         # Root layout wrapper
 │   └── page.tsx          # Main entry page
 ├── lib/prisma.ts         # Prisma client setup
 ├── prisma/schema.prisma   # Database schema
 ├── Dockerfile              # Build & run instructions
 ├── package.json 
 ├── README.md
 └── tsconfig.json

**📸 Evidence Screenshots (Attached in Submission)**

✅ Next.js running on localhost 3000

✅ Feedback API tested in terminal (cURL)

✅ Prisma Studio open (showing tables)

✅ Docker build logs + running container

✅ Application interface showing Tabs Builder + Escape Room

**🧩 Testing & Verification**
Area	Test	Result
Tabs Builder	Create/edit tabs	✅ Works as expected
Theme Toggle	Switch dark/light	✅ Persisted state
Escape Room	Timer + Hints + Doors	✅ Functional
API	Feedback POST/GET	✅ Tested via cURL
Database	Prisma Schema / Studio	✅ Records saved
Docker	Build + Run Container	✅ Working

**🧩 Reflection (Summary)**

This assignment enhanced my understanding of Next.js App Router, API routes, and Prisma integration with SQLite for local data storage.
It also introduced Docker containerization, helping me test and deploy a full-stack application in an isolated environment.
The project was a valuable exercise in modern frontend architecture, accessibility, and deployment best practices.

**📄 Student Details**
Name: Muqtada Al-Abbooda
Student ID: 21611156
Subject: CSE3CWA – Cloud-Based Web Applications Assignment 2