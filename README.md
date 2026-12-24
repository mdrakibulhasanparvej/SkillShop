# SkillShop Frontend

Next.js (App Router) + TypeScript + Tailwind CSS frontend for SkillShop, a workshop booking platform.

The full project README (problem, roles, features, live links, design decisions) and the Bangla `CODE_GUIDE.md` live in the workspace root.

## Local setup

```bash
npm install
cp .env.example .env     # BACKEND_URL=http://localhost:5000
npm run dev              # http://localhost:3000
```

The browser calls `/api/*` on the Next.js origin. `next.config.ts` rewrites `/api/:path*` to `${BACKEND_URL}/api/v1/:path*`, so the httpOnly session cookie stays first-party.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `BACKEND_URL` | Express backend origin, without `/api/v1` (e.g. `https://your-backend.vercel.app`) |
| `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH` | `true` to show the Google Identity Services button |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client id (same as backend `GOOGLE_CLIENT_ID`) |

For Google login, add both `http://localhost:3000` and the live frontend origin to the Authorized JavaScript origins in Google Cloud Console.

## Pages

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home with CTA to the catalog |
| `/courses` | Public | Catalog: server-side search, category filter, sort, pagination |
| `/courses/[id]` | Public | Course details, enroll & pay (Stripe Checkout redirect for students), reviews + review form |
| `/register` | Public | Register as `STUDENT` or `INSTRUCTOR` (email OTP verification follows) |
| `/registration` | Public | Redirects to `/register` |
| `/registration/verify-email` | Public | OTP verification (opens session on success) |
| `/login` | Public | Login, Google login, demo accounts; supports safe `?redirect=` |
| `/forgot-password`, `/reset-password` | Public | OTP-based password reset |
| `/payment/success`, `/payment/cancel` | Student | Stripe redirect landing pages (verify / cancel pending enrollment) |
| `/dashboard/student` | Student | Stats + one chart, enrollment history with payment status, own reviews (edit/delete) |
| `/dashboard/instructor` | Instructor | Stats + one chart, course CRUD (image upload), enrolled students (approve / complete / cancel) |
| `/dashboard/admin` | Admin | Stats + one chart, users (search/filter/pagination, role change, block/unblock), all payments |
| `/dashboard/profile` | Any signed-in role | Profile view/edit, avatar upload, password change |

Private pages use `AuthGuard` (`/login?redirect=<encoded path>`, only safe internal paths are accepted) and `RoleGuard` (own dashboard only; otherwise a 403 page). Each role has its own sidebar menu.

## Project structure

```
src/app/(public)/            # home, /courses, /courses/[id]
src/app/(authentication)/    # login, register, registration redirect, verify-email, forgot/reset password
src/app/dashboard/           # AuthGuard layout + role layouts (student, instructor, admin, profile)
src/app/payment/             # Stripe success / cancel landing pages
src/components/authentication/  # AuthGuard, RoleGuard, AccessDenied, VerifyEmail
src/components/forms/        # Login, Register, ForgotPassword, ResetPassword
src/components/Buttons/      # GoogleAuthButton (Google Identity Services), LogoutButton, ThemeToggleButton
src/components/modules/
  public/                    # PublicHeader
  course/                    # CourseCatalog, CourseCard, CourseDetail, CourseFormDialog, InstructorCourses
  enrollment/                # EnrollmentStatusBadge, InstructorEnrollments
  payment/                   # PaymentSuccess, PaymentCancel
  review/                    # ReviewForm, CourseReviews, MyReviews
  stats/                     # StatCard, EnrollmentStatusChart (Recharts)
  dashboard/                 # DashboardShell, Header, Sidebar, Footer, Student/Instructor/AdminDashboard
  admin/                     # AdminUsers, AdminPayments
  profile/                   # ProfilePage, ProfileAvatar, UserProfileBase
  dashboard/                 # shell + menus
src/api/                     # typed API functions (auth, user, admin, course, enrollment, payment, review, stats)
src/hooks/                   # TanStack Query hooks
src/schemas/                 # Zod schemas for forms
src/types/                   # shared TypeScript types
src/lib/                     # ofetch client, auth-redirect helpers, utils
src/routes/                  # sidebar menus per role
src/components/ui/           # shadcn-style UI primitives (Base UI)
src/components/shared/       # Pagination, SearchInput, TableSkeleton, FormFields, Logo ...
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Next dev server |
| `npm run build` | Production build |
| `npm run start` | Start production build |
| `npm run lint` | `biome check` |
| `npm run format` | `biome format --write` |
