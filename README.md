<img src="public/logo.svg" alt="" width="96">

# Donimo

*Done + domino:* finish one task and the next one follows. A personal task board with a soft glassmorphism look. Write a task down, drag it from Todo to Done and see your progress at a glance.

**Demo:** https://to-do-app-next-js-one.vercel.app/

![Landing page](docs/landing.jpg)

| Dashboard | Board |
| --- | --- |
| ![Dashboard with progress and weekly charts](docs/dashboard.jpg) | ![Board with four stages](docs/board.jpg) |

## Features

- **Board:** four stages (Todo, In Progress, Review, Done). Drag tasks between and within columns; the order is saved.
- **Dashboard:** progress by stage, tasks added in the last 7 days, and what is up next.
- **Tasks:** add, edit, move and delete from any screen, with an optional description.
- **Search:** filters the board by title and description.
- **Accounts:** sign up, sign in and a profile. Each user can only read and change their own tasks.
- **Every screen size:** a sidebar on desktop, bottom navigation on phones and tablets, and one column at a time on phones.
- **Accessibility:** works with the keyboard, and respects the reduced motion and reduced transparency settings.

### Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Move between cards and buttons |
| `Space` | Pick up or drop the focused card |
| Arrow keys | Move the picked-up card |
| `Esc` | Cancel a drag, or close a menu or dialog |

## Tech stack

- [Next.js 13](https://nextjs.org/) (pages router) and React 18
- [MongoDB](https://www.mongodb.com/) with Mongoose
- [NextAuth.js](https://next-auth.js.org/) with email and password, hashed with bcrypt
- [Tailwind CSS](https://tailwindcss.com/)
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) for drag and drop
- React Icons and React Toastify

## Getting started

You need Node.js and a MongoDB database.

```bash
git clone https://github.com/sajedeh-dev/ToDo-App-Next.js.git
cd ToDo-App-Next.js
npm install
cp .env.example .env
```

Fill in `.env`:

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Random string that signs the sessions |
| `NEXTAUTH_URL` | Address of the app, `http://localhost:3000` for development |

Then start the development server and open http://localhost:3000:

```bash
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

When you deploy, set the same three variables in your hosting provider's settings, with `NEXTAUTH_URL` set to the public address.

## Project structure

```
components/
  element/    Small building blocks: Button, Field, GlassCard, Modal
  layout/     Sidebar, top bar and bottom navigation
  module/     Board columns, charts, task dialogs, sign-in form
  template/   One component per page
context/      Tasks and profile shared by the signed-in pages
model/        Mongoose user model (tasks are stored inside the user)
pages/        Routes and API endpoints
styles/       Global styles and the glass classes
utils/        Statuses, task order, requests, database and session helpers
```

Colors, shadows and animations are defined in `tailwind.config.js`.
