# DeSent Studio - Workspace Designer

DeSent Studio is a high-performance, interactive workspace designer application. It allows users to visually configure and cost-estimate their ideal desk setup using a drag-and-drop canvas interface, themed zone bundles, and a real-time rental checkout flow.

![Workspace Designer Preview](/public/desk-hero.png)

## 🚀 Approach & Tech Choices

*   **Next.js (App Router)**: Chose Next.js for its robust client/server architecture, fast Turbopack compilation, and seamless deployment pipeline with Vercel. 
*   **Tailwind CSS**: Utilized to rapidly build a premium dark-mode aesthetic. I implemented custom CSS for complex glassmorphism, animated glow effects, and a dynamic grid background to simulate an architect's blueprint.
*   **Zustand for State Management**: Selected over React Context due to its minimal boilerplate and highly performant granular updates. This is critical to ensure that dragging multiple items across the canvas doesn't trigger slow, unnecessary re-renders across unconnected components.
*   **Framer Motion**: Implemented for all UI animations, but specifically chosen to handle the core drag-and-drop mechanics (`<motion.div drag>`). It abstracted away complex boundary constraint math and provided fluid, spring-physics animations right out of the box.
*   **Lucide React**: Used for clean, consistent, and lightweight vector iconography throughout the navigation and modals.

## 🛠️ What I'd Improve With More Time

If I had more time to expand and polish this project, I would focus on:

1.  **Persistence & Backend Connections**: Implement `localStorage` or a database (e.g., PostgreSQL with Prisma/Supabase) to store and retrieve previously saved workspace configurations across user sessions.
2.  **Advanced Canvas Mechanics**: Integrate a specialized library like `@dnd-kit` to introduce grid-snapping physics, boundary collision detection (to prevent desk items from overlapping unnaturally), and 3D rotational coordinates.
3.  **Real Payment Gateway**: Hook up the "Confirm & Checkout" confirmation button in the interface to a Stripe checkout session, properly handling recurring monthly subscription setups.
4.  **Touch-Specific Mobile Optimizations**: While the layout is responsive, dragging small items on mobile screens can be inaccurate. I would implement a hybrid architecture with a "click-to-place" control pad specifically shown on mobile viewports.
5.  **Multi-Theme Support**: Build out a pristine "Light Mode" with matching asset variants to cater to varying accessibility and aesthetic preferences.
6.  **Full Catalogue Expansion**: Shift the mock catalog data out of the static frontend file into a Headless CMS (like Sanity) offering users filterable layers by color, material, and brand.

## 📦 Running Locally

First, clone the repository, run the development server, and install dependencies:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
