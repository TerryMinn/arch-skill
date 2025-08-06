# Hinthar Admin Dashboard

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

This project is an admin dashboard for managing users and content. It provides a secure and efficient interface for administrators to perform their tasks.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Deployment

This project is configured for deployment to Cloudflare Pages using Wrangler.

To deploy the application, ensure you have [Wrangler](https://developers.cloudflare.com/workers/wrangler/get-started/) installed and configured with your Cloudflare account.

Then, run the following command:

```bash
npm run deploy
```

This will build the application and deploy it to your Cloudflare account.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Engineer Documentation

### Architecture

The project follows a feature-based architecture, where each feature has its own dedicated folder containing all related files, such as components, hooks, and types. This modular approach enhances code organization and maintainability.

### Technologies Used

- **Framework**: [Next.js](https://nextjs.org)
- **Authentication**: [Better Auth](https://www.npmjs.com/package/better-auth)
- **Database ORM**: [Prisma](https://www.prisma.io)
- **UI Components**: [Radix UI](https://www.radix-ui.com)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Form Management**: [React Hook Form](https://react-hook-form.com)
- **Schema Validation**: [Zod](https://zod.dev)

### Available Commands

- `npm run dev`: Starts the development server.
- `npm run build`: Creates a production build of the application.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the codebase for errors and style issues.
- `npm run seed`: Seeds the database with initial data.
- `npm run rollback`: Resets the database to its initial state.
- `npm run deploy`: Deploys the application to Cloudflare.
- `npm run preview`: Builds and previews the application locally using OpenNext.
- `npm run upload`: Builds and uploads the application assets to Cloudflare.
- `npm run cf-typegen`: Generates TypeScript types for the Cloudflare environment.
