
Project-FRONTEND-Skills.md – AI Knowledge Vault(sys-agent)
🎨 Design Language & Colors
The frontend uses a modern minimalist palette:

White (#FFFFFF) → Backgrounds, clean space

Silver (#C0C0C0) → Neutral accents, borders, subtle dividers

Black (#000000) → Text, icons, strong contrast

Blue (#007BFF) → Primary action color (buttons, highlights)

Gradients & Variants
Blue gradient: linear-gradient(90deg, #007BFF 0%, #0056b3 100%)

Silver gradient: linear-gradient(90deg, #C0C0C0 0%, #A9A9A9 100%)

Black opacity variants: rgba(0,0,0,0.7) for overlays, modals

White transparency: rgba(255,255,255,0.9) for cards and panels

🧩 Project Guide – Frontend Features
1. Signup & Login
Normal Auth (Express API)

React form → POST /auth/register or /auth/login

Store JWT in localStorage or httpOnly cookie

Attach JWT in headers for protected routes (Authorization: Bearer <token>)

Google Auth (Clerk Provider)

Install Clerk SDK (@clerk/clerk-react)

Wrap app with <ClerkProvider>

Use <SignIn /> and <SignUp /> components for Google OAuth

On success, Clerk provides a session token → forward to Express API for verification

2. Important Components
AuthForm → Handles signup/login with validation, styled with gradients

FileUpload → Drag‑and‑drop zone + button, shows progress bar

ChatBox → Flex container with scrollable messages, input at bottom

Navbar → Responsive top bar with logo, links, and user avatar

Dashboard → Grid/flex layout showing uploaded files and chat history

3. Flex Layout for All Screens
Use CSS Flexbox + Grid:

display: flex; flex-direction: column; for vertical stacking

flex: 1; to make chat area expand

@media queries for responsive breakpoints:

Mobile: single column

Tablet: two columns (sidebar + main)

Desktop: three columns (sidebar, content, chat)

Example:

css
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: row;
}

.sidebar {
  flex: 0.25;
}

.content {
  flex: 0.75;
}



PLAN:
Day 1: Setup React + Clerk provider, basic routing

Day 2: Build AuthForm (normal + Google login)

Day 3: FileUpload + ChatBox components

Day 4: Responsive layout with flex/grid

Day 5: Polish UI with gradients, finalize integration


