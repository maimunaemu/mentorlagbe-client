# MentorLagbe

## Smart Tuition & Mentorship Platform

Find verified tuition opportunities and meaningful learning support across Bangladesh.

## Quick links

| Resource | Link |
|---|---|
| Live Site | <!-- LIVE_CLIENT_URL --> https://YOUR-CLIENT-LINK.vercel.app |
| Server API | <!-- LIVE_SERVER_URL --> https://YOUR-SERVER-LINK.vercel.app |
| Client Repository | https://github.com/maimunaemu/mentorlagbe-client |
| Server Repository | https://github.com/maimunaemu/mentorlagbe-server |

## About

MentorLagbe helps students and parents in Bangladesh find verified tutors by subject, class level, learning mode, and budget. Tutors can showcase tuition batches and manage applications, while administrators moderate listings, manage users, and review payment activity.

## Test accounts

| Account | Email | Password |
|---|---|---|
| Admin | ad@gmail.com | <!-- ADD_ADMIN_PASSWORD --> YOUR_ADMIN_PASSWORD |
| Tutor | <!-- ADD_TUTOR_EMAIL --> YOUR_TUTOR_EMAIL | <!-- ADD_TUTOR_PASSWORD --> YOUR_TUTOR_PASSWORD |
| Student | <!-- ADD_STUDENT_EMAIL --> YOUR_STUDENT_EMAIL | <!-- ADD_STUDENT_PASSWORD --> YOUR_STUDENT_PASSWORD |

Stripe runs in test mode. Use card `4242 4242 4242 4242`, any future expiry, and any CVC.

## Key features

### Public

- Home page with animated hero, subject strip, featured tuitions, How It Works, and pricing.
- Browse approved and active tuitions with server-side search, filters, and pagination.
- Tuition details and student application flow.
- Pricing and About pages.

### Authentication

- Better Auth email/password and Google sign-in.
- JWT-backed protected API requests with role-based access.
- Student, Tutor, and Admin route protection.
- Session persistence across dashboard reloads.

### Student

- Student dashboard and application history.
- Apply for tuitions, track status, and cancel pending applications.
- Saved tuitions page and bookmark controls are included in the client.

### Tutor

- Tutor dashboard.
- Create tuition posts, manage own tuitions, and view/manage applicants through the available dashboard components.

### Admin

- Admin overview statistics.
- User management and role management.
- Tuition moderation and transaction views.

### Payments

- Stripe Checkout Pro plan flow.
- Tutor Pro: $15.
- Student Pro: $10.

### Media

- Direct ImgBB image upload integration for supported profile and tuition forms.

### UI/UX

- Responsive layouts and dark/light theme toggle in the public navbar.
- Collapsible dashboard sidebar.
- Route loading skeletons, custom 404 and error pages, toast notifications, and animated hero.
- Reviews and ratings: not included.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | Next.js App Router, React, JavaScript |
| Styling | Tailwind CSS 4 |
| Backend | Express.js, Node.js |
| Database | MongoDB official Node.js driver |
| Authentication | Better Auth, JWT/JWKS |
| Payments | Stripe Checkout and webhook flow |
| Media | ImgBB |
| Deployment | Vercel-ready client configuration |

## NPM packages used

### Dependencies

| Package | Version | Purpose |
|---|---|---|
| `better-auth` | `^1.7.29` | Authentication client integration |
| `next` | `16.5.0` | App Router framework |
| `react` | `19.3.1` | UI components |
| `react-dom` | `19.3.1` | React DOM rendering |
| `sonner` | `^2.0.8` | Toast notifications |

### Dev dependencies

| Package | Version | Purpose |
|---|---|---|
| `@tailwindcss/turbopack` | `4.3.3` | Tailwind/Turbopack integration |
| `eslint` | `^10` | JavaScript linting |
| `eslint-config-next` | `16.5.0` | Next.js ESLint rules |
| `tailwindcss` | `4.3.3` | Utility-first styling |

## Environment variables

| Name | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | API server base URL used by client API helpers and authentication |

Real values belong in `.env.local`, which is git-ignored. Never commit secrets.

## Getting started

Prerequisites: Node.js 20 or newer and a running MentorLagbe API server.

```bash
git clone https://github.com/maimunaemu/mentorlagbe-client.git
cd mentorlagbe-client
npm install
copy .env.example .env.local
npm run dev
```

Available scripts:

```bash
npm run dev
npm run build
npm run lint
npm start
```

## Project structure

```text
src/app/
├── page.js
├── about/          pricing/          tuitions/
├── sign-in/        sign-up/           payment/
└── dashboard/
    ├── admin/      student/           tutor/
    └── profile/

src/components/
├── auth/           brand/             dashboard/
├── home/           layout/            payment/
├── pricing/        tuition/           ui/
└── providers/
```

## Route map

| Audience | Routes |
|---|---|
| Public | `/`, `/about`, `/become-tutor`, `/pricing`, `/tuitions`, `/tuitions/[id]`, `/sign-in`, `/sign-up`, `/payment/success`, `/payment/cancel` |
| Student | `/dashboard/student`, `/dashboard/student/my-applications`, `/dashboard/student/saved`, `/dashboard/profile` |
| Tutor | `/dashboard/tutor`, `/dashboard/tutor/post-tuition`, `/dashboard/tutor/my-tuitions`, `/dashboard/tutor/applicants`, `/dashboard/profile` |
| Admin | `/dashboard/admin`, `/dashboard/admin/users`, `/dashboard/admin/tuitions`, `/dashboard/admin/transactions`, `/dashboard/profile` |

## Screenshots

<!-- ADD_SCREENSHOT: home -->
<!-- ADD_SCREENSHOT: browse-tuitions -->
<!-- ADD_SCREENSHOT: pricing -->
<!-- ADD_SCREENSHOT: dashboard -->

## Deployment

Deploy the client as a Vercel project and set `NEXT_PUBLIC_API_URL` to the deployed server URL. Configure the matching client origin on the API server. Verify authentication redirects, dashboard reloads, Stripe return pages, and image uploads after deployment.

## Author

Built by [maimunaemu](https://github.com/maimunaemu).

MentorLagbe is built for learners, parents, tutors, and administrators who want a clearer tuition marketplace experience.

