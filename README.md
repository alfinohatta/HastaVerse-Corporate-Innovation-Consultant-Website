# HastaVerse - Corporate Innovation Consultant Website

This is a starter project for a modern, responsive website built with Next.js, React, and Tailwind CSS. It showcases the services of a corporate innovation consultancy called "HastaVerse" and features interactive 3D elements using Three.js.

## Project Structure

The project follows a standard Next.js App Router structure:

```
/
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── globals.css     # Global CSS styles (Tailwind)
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # Main landing page
│   ├── components/         # Reusable React components
│   │   ├── 3d/             # 3D scene components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # Page sections (Hero, About, etc.)
│   │   └── ui/             # ShadCN UI components
│   └── lib/                # Utility functions and constants
└── package.json            # Project dependencies and scripts
```

## Tools & Frameworks

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, accessible, and customizable UI components.
- **[Three.js](https://threejs.org/)**: A popular 3D graphics library for creating and displaying animated 3D computer graphics in a web browser.
- **[Lucide React](https://lucide.dev/)**: A simply beautiful and consistent icon toolkit.

## Local Development

To run this project locally, follow these steps:

1.  **Install Dependencies**:
    Open your terminal, navigate to the project's root directory, and run the following command to install the necessary packages:
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    After the installation is complete, run this command to start the local development server:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    The application will be available at [http://localhost:9002](http://localhost:9002). Open this URL in your web browser to view the site. Any changes you make to the code will be automatically reflected in the browser.
