# Sumanth Reddy Kasireddy — Engineering Portfolio

A developer portfolio with project evidence, technical skills, and a portfolio assistant.

---

## ✨ Features

- **Portfolio assistant**: Groq answers questions using the project and profile content in the repository.
- **Hero greeting**: Staggered CSS entrance with support for reduced motion.
- **Projects**: A visible list of projects, led by RouteProof and its benchmark chart.
- **Contact**: Footer links for email, GitHub, LinkedIn, and the résumé PDF.
- 📊 **Analytics & Insights**: Integrated with Vercel Analytics and Speed Insights for real-time performance optimization.

---

## 🛠️ Tech Stack

### **Frontend & UI**
- **Core Framework**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **Styling**: CSS, Tailwind utilities, system fonts, and Lucide icons

### **Backend & AI Pipeline**
- **Serverless API**: Vercel Serverless Functions (`/api/chat`, `/api/contact`)
- **Contact storage**: Supabase (PostgreSQL) for the contact API.
- **LLM**: Groq API

---

## 📁 Project Structure

```text
portfolio/
├── api/                      # Vercel Serverless Functions
│   ├── chat.js               # Portfolio assistant endpoint (Groq)
│   └── contact.js            # Contact Form Endpoint
├── public/                   # Static assets and resume PDF
├── src/
│   ├── components/           # Reusable UI & 3D Components
│   │   ├── ChatBot.jsx       # Interactive AI ChatBot Widget
│   │   └── ui/               # Tailored UI primitives
│   ├── constants/            # Resume data, portfolio projects, and configuration
│   │   ├── index.js          # Navigation links and project data
│   │   └── resumeData.js     # Structured profile content for the assistant
│   ├── sections/             # Main page sections
│   │   ├── Navbar.jsx        # Navigation header
│   │   ├── Hero.jsx          # Animated hero introduction
│   │   ├── About.jsx         # Background and skills
│   │   ├── Work.jsx          # Featured projects showcase
│   │   └── Footer.jsx        # Contact and résumé links
│   ├── App.jsx               # Main Application Component
│   ├── index.css             # Design tokens & global tailwind styles
│   └── main.jsx              # Application entry point
├── package.json              # Dependencies and scripts
└── vite.config.js            # Vite build configuration
```

---

## 🚀 Getting Started

Follow these steps to run the application locally on your machine.

### **Prerequisites**
- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm** / **yarn**

### **1. Clone the Repository**
```bash
git clone https://github.com/Sumanthreddy4620/Anti_Portfolio.git
cd Anti_Portfolio/portfolio
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Environment Setup**
Create a `.env` file in the `portfolio` root folder and populate the following keys:

```env
# Portfolio assistant
GROQ_API_KEY=your_groq_api_key

# Contact API only
SUPABASE_URL=https://your-supabase-project.supabase.co
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
```

The assistant reads `src/constants/resumeData.js` and `src/constants/index.js` on the server. Update those files to change its context.

### **4. Run Development Server**
```bash
npm run dev
```
Open your browser at `http://localhost:5173` to view the portfolio.

---

## 📜 Available Scripts

In the `portfolio` directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Launches the local Vite development server with HMR. |
| `npm run build` | Bundles the application for production deployment. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to check for code quality and formatting issues. |
| `node --test chat.test.mjs` | Checks chat formatting and the Groq request with a mocked response. |

Vercel lets browsers cache the content-hashed bundles in `/build-assets/` for one year. The HTML can revalidate on reload so visitors pick up new deployments. Vite's local development server uses its own cache rules for live edits.

---

## 📬 Contact & Connect

**Sumanth Reddy Kasireddy**
- **Portfolio**: [sumanthreddykasireddy.vercel.app](https://sumanthreddykasireddy.vercel.app)
- **LinkedIn**: [linkedin.com/in/sumanthreddykasireddy](https://www.linkedin.com/in/sumanthreddykasireddy/)
- **GitHub**: [@Sumanthreddy4620](https://github.com/Sumanthreddy4620)
- **Email**: [sumanthreddykasireddy6@gmail.com](mailto:sumanthreddykasireddy6@gmail.com)

---

⭐ *If you like this project, feel free to give it a star on GitHub!*

