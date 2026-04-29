# Subscription Manager

A Next.js application for managing subscriptions with authentication and database integration.

## Features

- Google OAuth authentication
- Subscription CRUD operations
- Dashboard with metrics
- Responsive UI with TailwindCSS
- TypeScript support
- Prisma ORM

## Setup Instructions

### 1. Environment Variables

Copy the example environment file:
```bash
cp .env.example .env
```

### 2. Google OAuth Configuration

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth client ID"
5. Select "Web application" as the application type
6. Add authorized JavaScript origins:
   - `http://localhost:3000`
7. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
8. Copy the Client ID and Client Secret to your `.env` file:
   ```
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

### 3. Authentication Secret

Generate a secure secret for NextAuth:
```bash
openssl rand -base64 32
```
Add it to your `.env` file:
```
NEXTAUTH_SECRET=your-generated-secret
NEXTAUTH_URL=http://localhost:3000
```

### 4. Database Setup with Docker

1. Start the PostgreSQL container:
   ```bash
   docker-compose up -d
   ```
2. Configure your database connection in `.env`:
   ```
   DATABASE_URL="postgresql://subscription_manager:subscription_manager_password@localhost:5433/subscription_manager?schema=public"
   ```
3. Run database migrations (name it something descriptive like "init" or "add_subscriptions"):
   ```bash
   npx prisma migrate dev --name init
   ```
   The migration name:
   - Appears in your migration history
   - Helps identify what changes were made
   - Should describe the schema changes (e.g. "add_users_table")

To stop the database:
```bash
docker-compose down
```

### 5. Development

Start the development server:
```bash
npm run dev
```

## Deployment

### Vercel

1. Set all environment variables in Vercel project settings
2. Enable "Automatically expose System Environment Variables"
3. Add build command: `npm run build`

## Troubleshooting

- **Hydration errors**: Check for browser extensions that might modify the DOM
- **Authentication failures**: Verify Google OAuth credentials and callback URLs
- **Database issues**: Ensure Prisma schema matches your database
