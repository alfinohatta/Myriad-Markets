# Myriad Markets

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Shadcn/UI](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcn-ui&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

## Overview

Myriad Markets is a modern, professional-grade prediction markets platform where users can trade on the outcomes of future events. It's a forward-thinking application designed with a clean, high-energy user interface, built on a robust and scalable technology stack. This project serves as a starter for building sophisticated web applications with Next.js.

**Project Category:** Financial Technology (Fintech), Web Application, Social Trading.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
- [License](#license)

## Features

- **Modern UI/UX:** A visually appealing, responsive interface built with Shadcn/UI and Tailwind CSS.
- **Dynamic Content:** Features sections for markets, testimonials, partners, and FAQs.
- **Interactive Elements:** Includes carousels and infinitely scrolling logo walls.
- **Responsive Design:** Ensures a seamless experience across desktop, tablet, and mobile devices.
- **Server-Side Rendering:** Built with the Next.js App Router for optimal performance and SEO.

## Architecture

The application follows a client-server architecture centered around the Next.js framework.

```mermaid
graph TD
    subgraph User
        A[Browser]
    end

    subgraph "Firebase App Hosting"
        B[Next.js Application]
    end

    subgraph "Application Code"
        C[React Components]
        D[UI - Shadcn/UI & Tailwind]
        E[Static Data & Types]
    end

    A -- HTTP Request --> B
    B -- Renders --> C
    C -- Styled by --> D
    C -- Consumes --> E
```

**Data Flow Explanation:**

1.  **User Interaction:** The user accesses the application through their web browser.
2.  **Next.js Server:** The Next.js application, running on Firebase App Hosting, receives the request. It renders React Server Components for the initial page load.
3.  **Component Rendering:** React components (both server and client) construct the UI.
4.  **Styling:** Components are styled using Tailwind CSS and pre-built primitives from Shadcn/UI.
5.  **Data Source:** Currently, the application uses static, typed data from placeholder files located in `src/lib`. In a production scenario, this would be replaced by API calls to a backend or a database.

## Technology Stack

The project leverages a modern, TypeScript-first technology stack:

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **UI Library:** [React](https://reactjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Component Library:** [Shadcn/UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

## Project Structure

The codebase is organized following Next.js App Router conventions:

```
.
├── public/               # Static assets
├── src/
│   ├── app/              # Application routes and pages
│   │   ├── (main)/       # Main application layout group
│   │   ├── (marketing)/  # Marketing pages layout group
│   │   ├── globals.css   # Global styles
│   │   └── layout.tsx    # Root layout
│   ├── components/
│   │   ├── layout/       # Layout components (Header, Footer)
│   │   └── ui/           # Reusable UI components (Shadcn)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions, types, and placeholder data
├── .env                  # Environment variables
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies
└── tailwind.config.ts    # Tailwind CSS configuration
```

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en) (v20 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [your-repository-url]
    cd [repository-name]
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Project

1.  **Start the development server:**
    ```bash
    npm run dev
    ```

2.  **Open the application:**
    Open your browser and navigate to [http://localhost:9002](http://localhost:9002). The port is configured in `package.json`.

## License

This project is licensed under the MIT License.
