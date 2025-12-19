# CRM Demo Application

A modern, full-featured CRM (Customer Relationship Management) system built with Next.js, TypeScript, Supabase, and shadcn/ui.

## Features

### Core Modules
- **Dashboard** - Overview with key metrics and quick actions
- **Task Management** - Create, read, update, and delete tasks with status tracking
- **Team Management** - Manage teams and team members
- **Leads Module** - Track leads through the sales pipeline with phone numbers and country codes
- **Reports** - View analytics and performance metrics
- **Activity Logs** - Track all system activities and changes

### Key Features
- Email & password authentication
- Fast search functionality
- Table sorting (click on table headings)
- Advanced filtering and dropdowns
- Bulk delete with checkboxes
- Pagination for large datasets
- Responsive design
- Dark mode support
- Performance optimized for fast loading

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Deployment**: Vercel-ready
- **Icons**: Lucide React
- **Forms**: React Hook Form, Zod validation
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works fine)
- Git

### 1. Clone the Repository

```bash
cd crm-demo
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in your project details:
   - Name: `crm-demo` (or any name you prefer)
   - Database Password: Generate a strong password
   - Region: Choose closest to you
4. Click "Create new project" and wait for it to initialize

#### Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (under Project URL)
   - **anon/public key** (under Project API keys)

#### Configure Environment Variables

1. Update the `.env.local` file in the root directory with your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace the values with your actual Supabase credentials.

#### Set Up the Database

1. In your Supabase project, go to **SQL Editor**
2. Open the `supabase-schema.sql` file in this project
3. Copy the entire contents of the file
4. Paste it into the Supabase SQL Editor
5. Click "Run" to execute the SQL
6. This will create all necessary tables, indexes, and policies

### 4. Create a Test User

1. In Supabase, go to **Authentication** → **Users**
2. Click "Add user" → "Create new user"
3. Enter an email and password (e.g., `test@example.com` / `password123`)
4. Click "Create user"
5. The user will be created and you can use these credentials to log in

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Log In

Use the credentials you created in Step 4 to log in to the application.

## Project Structure

```
crm-demo/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── dashboard/          # Dashboard and module pages
│   │   │   ├── tasks/          # Task management
│   │   │   ├── teams/          # Team management
│   │   │   ├── leads/          # Lead management
│   │   │   ├── reports/        # Analytics & reports
│   │   │   └── logs/           # Activity logs
│   │   ├── login/              # Authentication page
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page (redirects)
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   └── dashboard/          # Dashboard components
│   ├── lib/
│   │   ├── supabase/           # Supabase client configs
│   │   └── utils.ts            # Utility functions
│   ├── types/                  # TypeScript type definitions
│   └── middleware.ts           # Auth middleware
├── supabase-schema.sql         # Database schema
└── README.md                   # This file
```

## Usage Guide

### Dashboard
- View overview statistics
- See recent activity
- Access quick actions

### Tasks
- Create tasks with title, description, status, priority, and due date
- Filter tasks by status
- Sort by any column (click the header)
- Search tasks by title
- Bulk delete multiple tasks using checkboxes
- Edit or delete individual tasks

### Teams
- Create and manage teams
- Add team descriptions
- Search and filter teams
- Bulk operations

### Leads
- Add leads with full contact information
- Phone numbers with country code selector
- Track leads through sales pipeline (New → Contacted → Qualified → Proposal → Negotiation → Won/Lost)
- Filter by status
- Search by name or email
- Bulk delete

### Reports
- View overall performance metrics
- Task completion rates
- Lead conversion rates
- Visual breakdowns with progress bars
- Filter by time range

### Logs
- View all system activities
- Filter by entity type
- Search through logs
- Paginated view (20 items per page)
- Sort by any column

## Performance Optimizations

This application is optimized for speed:

1. **Fast Authentication** - Middleware handles auth checks efficiently
2. **Optimized Queries** - Database indexes on frequently queried columns
3. **Client-side Filtering** - Fast search and filter without server round-trips
4. **Pagination** - Large datasets are paginated to reduce load times
5. **Efficient Rendering** - React Server Components where appropriate
6. **Row Level Security** - Database-level security without performance impact

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Environment Variables for Production

Make sure to set the same environment variables in your deployment platform:

```env
NEXT_PUBLIC_SUPABASE_URL=your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
```

## Database Schema Overview

### Tables
- `tasks` - Task management with status and priority
- `teams` - Team information
- `team_members` - Many-to-many relationship between teams and users
- `leads` - Lead tracking with contact info and sales pipeline
- `activity_logs` - System activity tracking
- `user_profiles` - Extended user information

All tables include:
- Row Level Security (RLS) policies
- Automatic timestamps
- Proper indexes for performance
- Foreign key relationships

## Customization

### Adding New Features
1. Create new pages in `src/app/dashboard/`
2. Add routes to the sidebar in `src/components/dashboard/sidebar.tsx`
3. Create database tables in Supabase
4. Add TypeScript types in `src/types/database.ts`

### Styling
- Modify `src/app/globals.css` for global styles
- Use Tailwind utility classes for component styling
- Customize shadcn/ui theme in `components.json`

## Troubleshooting

### "Failed to fetch" errors
- Check that your Supabase URL and anon key are correct in `.env.local`
- Ensure the database schema has been run
- Check that RLS policies are enabled

### Authentication issues
- Verify user exists in Supabase Auth
- Check middleware configuration
- Ensure cookies are enabled in browser

### Slow performance
- Check database indexes are created
- Verify you're using pagination for large datasets
- Enable caching in production

## Support

For issues or questions:
1. Check the Supabase documentation
2. Review the Next.js documentation
3. Check shadcn/ui documentation

## License

MIT License - feel free to use this project for learning or as a starting point for your own CRM system.
