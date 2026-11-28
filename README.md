# 🚀 CVora: AI Resume Builder & Analyzer

> An extraordinary AI-powered web application that helps users create professional resumes. It generates optimized content, improves phrasing, suggests keywords for ATS compatibility, and customizes resumes based on job roles, making resume creation faster, smarter, and more effective.


**Live Link (Cloudflare Pages):** [https://ai-resume-builder-a4e.pages.dev/](https://ai-resume-builder-a4e.pages.dev/)

---

## 🌟 Key Features
- **AI Text Enhancement**: Instantly rewrite summaries, experience, and skills to be highly professional and ATS-friendly.
- **Smart Resume Analyzer**: Upload a PDF or use an existing resume to get a comprehensive ATS score, pinpointed weaknesses, and actionable improvements.
- **Image Extraction & OCR**: Extracts text even from image-based Canva PDFs using Tesseract.js.
- **Live Preview & Export**: See your resume update in real-time and export to a high-resolution PDF format.

---

## 🤖 Artificial Intelligence Integration

CVora leverages state-of-the-art **Large Language Models (LLMs)** via the **Groq SDK** to provide lightning-fast, intelligent inferences:

- **Llama 3.1 8B Instant**: Powers the text enhancement features. It acts as an expert resume writer, dynamically adapting its system prompts to format and enrich summaries, experience bullet points, skills, coursework, and extracurricular activities.
- **Llama 3.3 70B Versatile**: Drives the complex Resume Analyzer. Acting as an experienced technical recruiter, it parses extracted resume text, evaluates it against a strict rubric, and returns a structured JSON response containing an ATS score (0-100), identified weaknesses, and specific ATS optimization tips.

---

## 🔌 API Integrations

The application intelligently integrates several APIs and libraries to provide robust functionality:
- **Groq API**: Core LLM provider for text generation, enhancement, and analysis.
- **Tesseract.js OCR API**: Used as a fallback visual scanner. If standard text extraction fails (e.g., image-based PDFs), it performs Optical Character Recognition on embedded images to recover text.
- **pdf-parse API**: Extracts raw text strings from standard PDF documents uploaded by the user.

---

## 🛣️ API Endpoints

### 📄 Resume Management (`/api/resumes`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Fetch all resumes for the authenticated user, sorted from newest to oldest. Includes an in-memory array fallback if MongoDB is not connected. |
| `GET` | `/:id` | Fetch a specific resume by its unique ID. |
| `POST` | `/` | Create and save a new resume structure. |
| `PUT` | `/:id` | Update an existing resume's content. |
| `DELETE`| `/:id` | Delete a specific resume. |
| `POST` | `/enhance` | Pass raw text and a `fieldType` to the Groq AI (Llama 3.1) to receive an ATS-optimized, professional rewrite. |

### 🔍 Resume Analyzer (`/api/analyzer`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/analyze` | Accepts a PDF file (`multipart/form-data`) or JSON data. Parses text (via `pdf-parse` or OCR) and evaluates it using Groq AI (Llama 3.3). Returns a JSON object with `score`, `weaknesses`, and `improvements`. |

---

## 🏗️ Project Structure

The codebase is split into a robust client-server architecture:

```text
CVora/
├── client/                     # React Frontend Application
│   ├── src/
│   │   ├── api/                # Axios instances & API route handlers
│   │   ├── assets/             # Static images, icons, and fonts
│   │   ├── components/         # Reusable UI components (Builder, Analyzer, Modals)
│   │   ├── context/            # React Context providers for global state management
│   │   ├── pages/              # Main view pages (Home, Dashboard, Builder)
│   │   ├── App.jsx             # Main React root component
│   │   ├── main.jsx            # React DOM rendering entry point
│   │   └── index.css           # Global styles & Tailwind configuration
│   ├── package.json            # Client dependencies
│   └── vite.config.js          # Vite bundler configuration
│
├── server/                     # Node.js / Express Backend Application
│   ├── models/                 # Mongoose database schemas (Resume.js)
│   ├── routes/                 # Express API routes (resumeRoutes.js, analyzerRoutes.js)
│   ├── uploads/                # Temporary local storage for PDF file parsing
│   ├── .env                    # Environment variables (Groq keys, Mongo URI)
│   ├── index.js                # Express server entry point
│   └── package.json            # Server dependencies
│
└── README.md                   # Project documentation
```

---

## 🛠️ Technology Stack

### Frontend (Client)
- **React (v19)**: The core UI library used to build the interactive, component-based user interface.
- **Vite (v8)**: A next-generation frontend tooling and bundler that provides a blazing-fast development environment.
- **Tailwind CSS (v4)**: A utility-first CSS framework used for rapid UI styling, ensuring a fully responsive and modern design (including dark mode).
- **React Router DOM**: Handles client-side routing and navigation between the dashboard, builder, and analyzer pages without reloading the browser.
- **html-to-image & jsPDF**: Working in tandem, these libraries capture the DOM nodes of the completed resume, convert them into high-resolution JPEGs, and bundle them into an ATS-friendly, downloadable PDF format.
- **Lucide React**: Provides the clean, modern SVG icons used throughout the dashboard and builder.

### Backend (Server)
- **Node.js & Express.js**: The core server runtime and minimalist web framework handling the REST API routing.
- **MongoDB & Mongoose**: NoSQL database and Object Data Modeling (ODM) library used to store user resumes. (The app smartly includes an in-memory JSON fallback if MongoDB is not connected).
- **Groq SDK (Llama 3 Models)**: Integrates advanced Large Language Models for lightning-fast resume scoring, feedback generation, and text enhancement.
- **pdf-parse**: A server-side library used to strip and extract raw text from uploaded PDF resumes.
- **Tesseract.js**: An Optical Character Recognition (OCR) engine used as a brilliant fallback mechanism. If `pdf-parse` fails to find text (e.g., if the user uploaded an image-based Canva PDF), Tesseract kicks in to read the text visually.
- **Multer**: Middleware used to intercept and handle `multipart/form-data` for file uploads.

---

## 🧠 Data Structures & Algorithms (DSA)

While modern web development relies heavily on APIs, several fundamental algorithms and data structures are actively running beneath the surface of this project:

### 1. Byte-Level Scanning (Linear Array Traversal)
In the backend (`analyzerRoutes.js`), the `extractImagesFromPdf` function performs a **Linear Scan (O(N) Time Complexity)** over raw binary buffers. It operates similarly to a sliding window or two-pointer algorithm:
- It traverses the PDF file's byte array to find the exact hex markers for the start of a JPEG (`FF D8 FF`) and the end of a JPEG (`FF D9`).
- This allows the system to manually extract embedded images from corrupted or image-based PDFs so they can be fed into the OCR engine.

### 2. Sorting Algorithms
When fetching resumes, they must be displayed from newest to oldest.
- The MongoDB query uses `.sort({ updatedAt: -1 })`, which leverages highly optimized **B-Tree** database algorithms to sort records in `O(log N)` time.
- The in-memory fallback uses JavaScript's native `Array.prototype.sort()`. Under the hood, modern V8 engines implement this as **TimSort** (a hybrid of Merge Sort and Insertion Sort), running in `O(N log N)` time.

### 3. Array Searching & Filtering (O(N))
Linear search algorithms are utilised extensively throughout both the frontend and backend:
- `Array.filter()` is used in the frontend builder to delete specific experience/education blocks.
- `Array.find()` and `findIndex()` are used in the backend to locate specific resumes by ID in the in-memory array fallback. 

### 4. Tree Traversals (Serialization & DOM)
- **Virtual DOM**: React inherently operates on a Tree data structure. When you type in the resume builder, React traverses the Virtual DOM tree to calculate the most efficient way to update the actual DOM via a heuristic `O(N)` diffing algorithm.
- **JSON Serialization**: Preparing the complex, deeply-nested resume data to be sent to the Groq AI involves `JSON.stringify()`. This function performs a **Depth-First Search (DFS)** traversal over your JavaScript objects to serialize them into a text string.

### 5. Immutability Patterns (State Management)
On the frontend, the state of the resume is managed using pure functions to ensure predictable rendering. When you add a new "Skill" or "Experience" block, the code doesn't mutate the existing array. Instead, it uses the spread operator `[...array]` to create a shallow copy (`O(N)` space and time complexity) and appends the new node. This is a fundamental pattern in functional programming that prevents race conditions in UI state.
