# Setif Developers Group (SDG) Website

![SDG Logo](/public/SDG.png)

## 🚀 Overview

This repository contains the source code for the official website of the **Setif Developers Group (SDG)**. SDG is a dynamic scientific club affiliated with the Faculty of Sciences at **Ferhat Abbas Sétif 1 University**.

The website serves as a hub for the community, showcasing our activities, departments, members, and projects. It also provides a portal for new members to join the club.

## ✨ Features

- **Modern & Responsive Design:** Built with a mobile-first approach using Tailwind CSS, ensuring a seamless experience across all devices.
- **Dynamic Navigation:** Smooth scrolling for internal sections and client-side routing for external pages (like Registration).
- **Interactive Elements:**
  - **Hero Section:** Engaging introduction with key statistics.
  - **Departments:** Detailed overview of our specialized teams (Administration, Development, Design, Media, Organization, Competitive).
  - **Projects Showcase:** Highlighted projects with hover effects and details.
  - **Members Gallery:** Spotlight on our core team members and their roles.
  - **Partners:** A section dedicated to our collaborators and sponsors.
- **Registration Portal:** A dedicated page for new members to apply, featuring a comprehensive form.
- **Contact Form:** Integrated contact section for inquiries.
- **Animations:** Smooth fade-in and scroll animations for a polished feel.

## 🛠️ Technology Stack

This project is built using modern web development technologies:

- **Frontend Framework:** [React](https://reactjs.org/) (v18)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 📦 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/setif-developers-group/website.git
   cd website
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist` directory.

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components (Navbar, Hero, About, etc.)
├── types/           # TypeScript type definitions
├── App.tsx          # Main application component & Routing setup
├── main.tsx         # Entry point
└── index.css        # Global styles and Tailwind directives
public/              # Static assets (images, logos)
```

## 🤝 Contributing

We welcome contributions from the community! If you'd like to improve the website:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/YourFeature`).
3. Commit your changes (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Open a Pull Request.

## 📞 Contact & Social Media

Connect with us:

- **Email:** algeria.data@gmail.com
- **LinkedIn:** [Setif Developers Group](https://www.linkedin.com/company/setif-developers-group-sdg/)
- **Instagram:** [@setif_developers_group](https://www.instagram.com/setif_developers_group/)
- **Facebook:** [Setif Developers Group](https://www.facebook.com/SetifDevelopersGroup)
- **GitHub:** [setif-developers-group](https://github.com/setif-developers-group)

---

<p align="center">
  Made with ❤️ by the Setif Developers Group
</p>
