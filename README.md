# Amoura - Relationship Connection App

Amoura is an interactive relationship app built with Next.js that helps couples deepen their connection through relationship cards, challenges, and interactive activities.

## Features

- **Interactive Card Game**: Explore conversation prompts across different categories (Talk, Deep Dive, Dare, Touch, Wild)
- **Relationship Timeline**: Document and celebrate special moments together
- **Couple Games**: Play interactive games designed to strengthen your bond
- **Mindfulness Exercises**: Connect through shared meditation activities
- **Compatibility Insights**: Track relationship strengths and growth areas
- **Journal & Memories**: Document your journey together
- **Relationship Goals**: Set and achieve goals as a couple

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) (App Router)
- **Package Manager**: [Bun](https://bun.sh/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) & React Testing Library
- **Containerization**: [Docker](https://www.docker.com/)

## Architecture

The project follows a modular architecture:
- **Hooks**: Business logic is encapsulated in custom hooks (e.g., `useAmouraGame`).
- **Components**: UI is broken down into small, reusable components in the `components/` directory.
- **Utils**: Pure helper functions are centralized in `lib/utils.ts`.
- **Types**: Shared TypeScript interfaces are defined in `types/index.ts`.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed locally
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ibrahimraimi/amoura.git
   cd amoura
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Start the development server:
   ```bash
   bun run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Testing

Run the integration test suite:
```bash
bun run test
```

## Docker Support

You can run the application using Docker:

```bash
# Build the image
docker compose build

# Run the container
docker compose up -d
```

The application will be available at `http://localhost:3000`.
