# 📊 Fraction Admin Panel

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232a?logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/State-Zustand-764abc)](https://github.com/pmndrs/zustand)
[![React Query](https://img.shields.io/badge/Data-React%20Query-FF4154)](https://tanstack.com/query/latest)
[![NextAuth.js](https://img.shields.io/badge/Auth-NextAuth.js-000)](https://next-auth.js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](#-license)

An **admin dashboard** built with **Next.js 15, React 19, TailwindCSS, Zustand, and React Query**, designed for scalability, authentication, and modern UI components.

---

## 📸 Preview

<img width="1914" height="908" alt="Image" src="https://github.com/user-attachments/assets/65cc90b4-6511-4f03-9f61-14a51cacd7f8" />

---

## 📦 Features

- 🔑 Authentication with **NextAuth.js**
- 📡 Server state syncing via **React Query**
- 📦 Global state with **Zustand**
- ✅ Forms with **React Hook Form** + **Zod** validation
- 🎨 **TailwindCSS 4**, Radix UI primitives, Lucide icons
- 🧹 Linting (ESLint 9) & formatting (Prettier + sort imports)
- ⚡ Turbopack dev server for fast DX

---

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router) + Turbopack
- **Language:** TypeScript 5
- **UI:** TailwindCSS 4, Radix UI, Lucide React
- **State:** Zustand
- **Data:** TanStack React Query + Axios
- **Forms:** React Hook Form + Zod
- **Auth:** NextAuth.js
- **Quality:** ESLint, Prettier, @ianvs/prettier-plugin-sort-imports

---

## 📂 Project Structure

```bash
fraction-admin-panel/
├── src/
│   ├── app/              # Next.js App Router (routes, layouts, pages)
│   ├── components/       # Reusable UI components
│   ├── hooks/            # Custom hooks (zustand stores, queries, etc.)
│   ├── lib/              # Utilities, configs, constants
│   ├── pages/            # (Optional) legacy routes or NextAuth callbacks
│   └── styles/           # Global styles if needed
├── public/               # Static assets
├── .eslintrc.json        # ESLint configuration
├── tailwind.config.ts    # Tailwind configuration
└── package.json
