# barberbot.uz — Full System Architecture & Implementation Plan

---

## SECTION 1 — PRODUCT OVERVIEW

**barberbot.uz** is a multi-tenant SaaS platform for barbershops in Uzbekistan. It enables barbershop owners to manage bookings, clients, barbers, and services through a centralized platform — accessible via Telegram bots and a web dashboard.

### How it works:

1. **Platform owner (super admin)** onboards salons via a web dashboard — creates salon accounts, assigns admins, configures services.
2. **Clients** interact with a single shared Telegram bot. They pick a salon (via deep link or search), register, choose a barber and service, book a slot, upload a payment screenshot, and receive reminders.
3. **Salon admins** use a separate shared Telegram admin bot AND a web dashboard to manage their salon — review screenshots, approve/reject bookings, manage barbers, view analytics.
4. **Multi-tenancy** is achieved at the data layer: every document in MongoDB is scoped to a `salonId`. There is one bot token for all clients, one bot token for all admins. Salon context is resolved via deep links (`t.me/barberbotuz?start=salon_topchisartarosh`), session state, or admin assignment.

### Why multi-tenant:
- Single deployment, single codebase — low operational cost
- Scales horizontally by adding salons, not infrastructure
- Centralized analytics and billing for the platform owner
- Clients can discover and switch between salons inside one bot

---

## SECTION 2 — MVP SCOPE

### INCLUDED in MVP:

| Feature | Status |
|---------|--------|
| Multi-tenant salon support | Yes |
| Client registration (name, phone, district, village) | Yes |
| Service + pricing management per salon | Yes |
| Barber management per salon | Yes |
| Time slot calculation engine | Yes |
| Booking creation flow | Yes |
| Screenshot upload as payment proof | Yes |
| Manual screenshot review (approve/reject) | Yes |
| Booking statuses: pending → confirmed → completed / no-show / cancelled | Yes |
| Client notes (VIP, debtor, custom) | Yes |
| Telegram reminders (1 day, 1 hour before) | Yes |
| Repeat booking (one-click rebook) | Yes |
| Favorite barber | Yes |
| Salon admin web dashboard | Yes |
| Super admin web dashboard | Yes |
| Basic analytics per salon | Yes |
| Salon onboarding by super admin | Yes |
| Cloudinary for screenshot uploads | Yes |

### EXCLUDED from MVP:

| Feature | Reason |
|---------|--------|
| Payment gateway (Click, Payme, Stripe) | Manual screenshot review only |
| Separate Telegram bot per salon | Shared bot with deep link routing |
| Client-facing web app | Telegram bot only for clients in MVP |
| SMS notifications | Telegram only |
| Multi-language i18n | Uzbek + Russian hardcoded strings in MVP |
| Rating / review system | Post-MVP |
| Loyalty / rewards | Post-MVP |
| Waitlist | Post-MVP |
| Calendar sync (Google/Apple) | Post-MVP |
| Revenue / financial reports | Post-MVP |
| Staff payroll | Post-MVP |

---

## SECTION 3 — MONOREPO ARCHITECTURE

### Tooling: **pnpm workspaces + Turborepo**

**Why pnpm:**
- Strict dependency isolation (no phantom deps)
- Fast installs with content-addressable storage
- Native workspace support
- Saves disk space

**Why Turborepo:**
- Parallel task execution (`turbo run build --filter=...`)
- Smart caching — skips unchanged packages
- Dependency graph awareness
- Simple config via `turbo.json`

### Workspace layout:

```
barberbot/
├── apps/
│   ├── api/          → Express.js backend API
│   ├── web/          → React SPA (salon admin + super admin)
│   ├── client-bot/   → Telegraf client-facing bot
│   └── admin-bot/    → Telegraf salon admin bot
├── packages/
│   ├── types/        → Shared TypeScript interfaces & enums
│   ├── constants/    → Shared constants (statuses, roles, limits)
│   ├── utils/        → Shared utility functions
│   ├── validators/   → Shared Zod validation schemas
│   ├── db/           → Mongoose models & connection logic
│   ├── config/       → Environment config loader
│   ├── eslint-config/ → Shared ESLint configuration
│   └── tsconfig/     → Shared TypeScript configs
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

### What each app does:

| App | Purpose | Port |
|-----|---------|------|
| `apps/api` | REST API serving web dashboard and bots | 4000 |
| `apps/web` | React SPA for salon admin + super admin | 3000 |
| `apps/client-bot` | Telegram bot for clients (booking, registration) | — (polling/webhook) |
| `apps/admin-bot` | Telegram bot for salon admins (review, manage) | — (polling/webhook) |

### What each shared package does:

| Package | Purpose |
|---------|---------|
| `@barberbot/types` | TypeScript interfaces, enums, DTOs — shared across all apps |
| `@barberbot/constants` | Status enums, role constants, limits, error codes |
| `@barberbot/utils` | Date formatting, phone normalization, slug generation, UZ-specific helpers |
| `@barberbot/validators` | Zod schemas for request validation — used in API + bots + web forms |
| `@barberbot/db` | Mongoose schemas, models, and connection helper — used by API + bots |
| `@barberbot/config` | Env loader using dotenv — typed config object |
| `@barberbot/eslint-config` | Shared ESLint rules |
| `@barberbot/tsconfig` | Base `tsconfig.json` files extended by each app |

### Code sharing rules:

1. **Types/interfaces** → always in `@barberbot/types`
2. **Validation schemas** → in `@barberbot/validators` (Zod). Used server-side in API middleware and client-side in React forms.
3. **Mongoose models** → in `@barberbot/db`. Imported by `api`, `client-bot`, `admin-bot`. NOT by `web`.
4. **Business logic** → stays in app-specific code. Do NOT put Express route handlers or bot scenes in shared packages.
5. **React components** → stay in `apps/web`. No shared UI package needed in MVP (only one frontend).

### Environment config:

- Single `.env` file at monorepo root
- `@barberbot/config` package reads it and exports typed config
- Each app imports `{ config }` from `@barberbot/config`
- `.env.example` documents all variables

### Keeping boundaries clean:

- `apps/web` should NEVER import `@barberbot/db` (no Mongoose in frontend)
- `apps/web` uses `@barberbot/types` and `@barberbot/validators` only
- Bots (`client-bot`, `admin-bot`) can import `@barberbot/db` directly for MVP (no API indirection needed — they share the same process boundary)
- API is the authoritative data layer for the web dashboard

---

## SECTION 4 — SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTS (Telegram)                    │
│         t.me/barberbotuz?start=<salon_slug>             │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   client-bot    │ ◄── Telegraf (polling in dev, webhook in prod)
              │   (Node.js)     │
              └────────┬────────┘
                       │ Direct DB access (Mongoose)
                       ▼
              ┌─────────────────┐        ┌──────────────┐
              │    MongoDB      │ ◄──────│  admin-bot   │
              │  (Atlas / self) │        │  (Node.js)   │
              └────────┬────────┘        └──────┬───────┘
                       │                        │
                       │                        │ Direct DB access
                       ▼                        │
              ┌─────────────────┐               │
              │   REST API      │ ◄─────────────┘ (also used for webhook endpoints)
              │   (Express.js)  │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   Web Dashboard │
              │   (React SPA)   │
              │   salon admin   │
              │   super admin   │
              └─────────────────┘

              ┌─────────────────┐
              │   Cloudinary    │ ◄── Screenshot uploads from bot & API
              └─────────────────┘

              ┌─────────────────┐
              │  node-cron      │ ◄── Reminder scheduler (runs inside API process)
              └─────────────────┘
```

### Multi-tenant separation logic:

Every MongoDB document that is salon-specific has a `salonId` field. All queries filter by `salonId`.

**Client bot tenant resolution:**
1. User clicks deep link: `t.me/barberbotuz?start=topchisartarosh`
2. Bot resolves `topchisartarosh` → `salonId` via Salon collection
3. Session stores `salonId` for subsequent interactions
4. User can switch salon via `/start <slug>` again

**Admin bot tenant resolution:**
1. Admin is linked to a salon via `Admin.salonId`
2. On first interaction, admin authenticates with phone number
3. Bot looks up admin record → resolves `salonId`
4. All subsequent operations are scoped to that salon

**Web dashboard tenant resolution:**
1. Admin logs in with credentials → JWT contains `salonId` and `role`
2. All API requests include JWT → backend scopes queries by `salonId`
3. Super admin has `role: 'superadmin'` → can query across all salons

### Reminder scheduler:

- `node-cron` job runs every 15 minutes inside the API process
- Queries bookings with status `confirmed` and `startTime` approaching
- Sends Telegram message via bot API (using stored `chatId`)
- Marks reminder as sent in `ReminderLog` collection
- Two triggers: 24h before and 1h before

---

## SECTION 5 — DATABASE DESIGN

### 5.1 Salon

```typescript
// Collection: salons
{
  _id: ObjectId,
  name: string,              // "Top Chi Sartarosh"
  slug: string,              // "topchisartarosh" — unique, used in deep links
  botDisplayName: string,    // "Top Chi Sartarosh Bot" — shown in UX, not a real bot
  phone: string,             // salon contact phone
  address: string,           // physical address
  district: string,          // tuman
  city: string,              // shahar
  description: string,       // short description
  logoUrl: string,           // Cloudinary URL
  workingHours: {
    monday:    { open: "09:00", close: "19:00", isOff: false },
    tuesday:   { open: "09:00", close: "19:00", isOff: false },
    wednesday: { open: "09:00", close: "19:00", isOff: false },
    thursday:  { open: "09:00", close: "19:00", isOff: false },
    friday:    { open: "09:00", close: "19:00", isOff: false },
    saturday:  { open: "09:00", close: "17:00", isOff: false },
    sunday:    { open: "00:00", close: "00:00", isOff: true },
  },
  timezone: string,          // "Asia/Tashkent" (default for all in MVP)
  isActive: boolean,         // super admin can deactivate
  subscriptionStatus: string, // 'active' | 'trial' | 'suspended' — for future billing
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { slug: 1 } — unique
// { isActive: 1 }
```

### 5.2 Admin

```typescript
// Collection: admins
{
  _id: ObjectId,
  salonId: ObjectId,         // ref: Salon — null for super admin
  name: string,
  phone: string,             // unique per role scope
  telegramChatId: number,    // for admin bot communication
  email: string,             // for web login
  passwordHash: string,      // bcrypt
  role: 'superadmin' | 'salonadmin',
  isActive: boolean,
  lastLoginAt: Date,
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { email: 1 } — unique
// { phone: 1 }
// { salonId: 1, role: 1 }
// { telegramChatId: 1 }
```

### 5.3 Barber

```typescript
// Collection: barbers
{
  _id: ObjectId,
  salonId: ObjectId,         // ref: Salon
  name: string,
  phone: string,
  photoUrl: string,          // Cloudinary
  specialties: string[],     // ["haircut", "beard"]
  workingHours: {            // override salon hours if needed
    monday:    { open: "09:00", close: "19:00", isOff: false },
    // ... same as salon
  },
  breakTime: { start: "13:00", end: "14:00" }, // lunch break
  isActive: boolean,
  sortOrder: number,         // display order
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { salonId: 1, isActive: 1 }
// { salonId: 1, sortOrder: 1 }
```

### 5.4 Client

```typescript
// Collection: clients
{
  _id: ObjectId,
  telegramId: number,        // Telegram user ID — globally unique
  chatId: number,            // for sending messages
  firstName: string,
  lastName: string,
  phone: string,             // required at registration
  district: string,
  village: string,
  registeredSalonIds: [ObjectId],  // salons this client has used
  favoriteBarbers: [
    { salonId: ObjectId, barberId: ObjectId }
  ],
  isBlocked: boolean,        // super admin can block
  language: 'uz' | 'ru',    // preferred language
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { telegramId: 1 } — unique
// { phone: 1 }
// { registeredSalonIds: 1 }
```

### 5.5 Service

```typescript
// Collection: services
{
  _id: ObjectId,
  salonId: ObjectId,
  name: string,              // "Soch olish" / "Haircut"
  nameRu: string,            // Russian name
  description: string,
  price: number,             // in UZS (e.g., 30000)
  durationMinutes: number,   // 30, 45, 60
  category: string,          // 'haircut' | 'beard' | 'styling' | 'combo' | 'other'
  isActive: boolean,
  sortOrder: number,
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { salonId: 1, isActive: 1 }
// { salonId: 1, category: 1 }
```

### 5.6 Booking

```typescript
// Collection: bookings
{
  _id: ObjectId,
  salonId: ObjectId,
  clientId: ObjectId,        // ref: Client
  barberId: ObjectId,        // ref: Barber
  serviceId: ObjectId,       // ref: Service
  date: string,              // "2026-03-20" (ISO date string)
  startTime: string,         // "14:00"
  endTime: string,           // "14:30" (calculated from service duration)
  startDateTime: Date,       // full ISO datetime for queries & reminders
  endDateTime: Date,
  price: number,             // snapshot of service price at booking time
  status: 'pending_screenshot' | 'pending_review' | 'confirmed' | 'completed' | 'cancelled' | 'no_show' | 'rejected' | 'expired',
  screenshotUrl: string,     // Cloudinary URL
  screenshotUploadedAt: Date,
  screenshotReviewedAt: Date,
  screenshotReviewedBy: ObjectId, // admin who reviewed
  rejectionReason: string,
  cancelledAt: Date,
  cancelledBy: 'client' | 'admin',
  cancellationReason: string,
  completedAt: Date,
  noShowMarkedAt: Date,
  isRepeatBooking: boolean,
  originalBookingId: ObjectId, // if this is a repeat of another booking
  reminderSent24h: boolean,
  reminderSent1h: boolean,
  expiresAt: Date,           // auto-expire if no screenshot uploaded within X minutes
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { salonId: 1, status: 1 }
// { salonId: 1, barberId: 1, date: 1 } — slot queries
// { salonId: 1, clientId: 1 }
// { clientId: 1, status: 1 }
// { startDateTime: 1 } — reminder queries
// { expiresAt: 1 } — expiration job
// { status: 1, reminderSent24h: 1 } — reminder job
// { status: 1, reminderSent1h: 1 }
```

### 5.7 ClientNote

```typescript
// Collection: clientnotes
{
  _id: ObjectId,
  salonId: ObjectId,
  clientId: ObjectId,
  adminId: ObjectId,         // who wrote it
  type: 'returning' | 'vip' | 'debtor' | 'frequent_canceller' | 'custom',
  text: string,              // free-text note
  createdAt: Date,
}

// Indexes:
// { salonId: 1, clientId: 1 }
```

### 5.8 ReminderLog

```typescript
// Collection: reminderlogs
{
  _id: ObjectId,
  bookingId: ObjectId,
  type: '24h' | '1h',
  sentAt: Date,
  success: boolean,
  errorMessage: string,      // if failed
  retryCount: number,
  createdAt: Date,
}

// Indexes:
// { bookingId: 1, type: 1 } — unique compound
```

### 5.9 SalonSettings

```typescript
// Collection: salonsettings
{
  _id: ObjectId,
  salonId: ObjectId,         // unique
  bookingLeadTimeMinutes: number,  // minimum time before booking (default: 60)
  maxAdvanceBookingDays: number,   // how far ahead clients can book (default: 14)
  screenshotExpiryMinutes: number, // auto-expire booking if no screenshot (default: 30)
  slotIntervalMinutes: number,     // slot granularity: 15 or 30 (default: 30)
  autoConfirm: boolean,           // false for MVP (always manual)
  welcomeMessage: string,         // custom welcome text in bot
  notifyAdminOnBooking: boolean,  // send Telegram notification to admin
  notifyAdminOnScreenshot: boolean,
  createdAt: Date,
  updatedAt: Date,
}

// Indexes:
// { salonId: 1 } — unique
```

---

## SECTION 6 — BOOKING AND SCREENSHOT WORKFLOW

### Full booking lifecycle:

```
Client selects salon → barber → service → date → time slot
                            │
                            ▼
                   Booking created
                   status: 'pending_screenshot'
                   expiresAt: now + 30min
                            │
            ┌───────────────┴───────────────────┐
            │                                   │
            ▼                                   ▼
    Client uploads screenshot           Timer expires (no screenshot)
    status → 'pending_review'           status → 'expired'
    screenshotUrl saved                 Slot freed
            │
            ▼
    Admin reviews screenshot
            │
    ┌───────┴───────┐
    │               │
    ▼               ▼
  APPROVE         REJECT
  status →        status → 'rejected'
  'confirmed'     rejectionReason saved
    │             Client notified → can retry
    │
    ▼
  Reminders sent (24h, 1h before)
    │
    ├──────────────────┐──────────────────┐
    ▼                  ▼                  ▼
  COMPLETED        NO-SHOW            CANCELLED
  status →         status →           status → 'cancelled'
  'completed'      'no_show'          cancelledBy: client|admin
  completedAt      noShowMarkedAt     cancellationReason
```

### Booking statuses:

| Status | Description |
|--------|-------------|
| `pending_screenshot` | Booking created, waiting for payment screenshot |
| `pending_review` | Screenshot uploaded, waiting for admin review |
| `confirmed` | Admin approved screenshot, booking is confirmed |
| `completed` | Service was provided, booking is done |
| `cancelled` | Cancelled by client or admin |
| `no_show` | Client did not show up |
| `rejected` | Admin rejected the screenshot |
| `expired` | No screenshot uploaded within time limit |

### Valid state transitions:

```
pending_screenshot → pending_review (screenshot uploaded)
pending_screenshot → expired (timeout)
pending_screenshot → cancelled (client cancels)
pending_review → confirmed (admin approves)
pending_review → rejected (admin rejects)
pending_review → cancelled (client/admin cancels)
confirmed → completed (admin marks done)
confirmed → no_show (admin marks no-show)
confirmed → cancelled (client/admin cancels)
rejected → pending_review (client re-uploads screenshot)
```

---

## SECTION 7 — SLOT CALCULATION LOGIC

### Inputs for slot calculation:

1. `barberId` — which barber
2. `date` — which day (e.g., "2026-03-20")
3. `serviceDuration` — how long the service takes (in minutes)
4. Barber's working hours for that day of week
5. Barber's break time
6. Existing confirmed/pending bookings for that barber on that date
7. Salon's `slotIntervalMinutes` (15 or 30)
8. Salon's `bookingLeadTimeMinutes` (minimum time from now)

### Algorithm:

```
function getAvailableSlots(barberId, date, serviceDuration, salonSettings):

  1. Get barber's working hours for the day of week
     - If isOff → return empty
     - If barber.isActive is false → return empty

  2. Generate all possible slot start times:
     - From barber.open to (barber.close - serviceDuration)
     - Step by salonSettings.slotIntervalMinutes
     - Example: open=09:00, close=19:00, interval=30, duration=30
       → [09:00, 09:30, 10:00, ..., 18:30]

  3. Remove slots that overlap with barber's break time:
     - If slot [start, start+duration] overlaps [breakStart, breakEnd] → remove

  4. Get all existing bookings for this barber on this date
     where status IN ('pending_screenshot', 'pending_review', 'confirmed'):
     - These slots are "taken"

  5. Remove slots that conflict with existing bookings:
     - For each existing booking [bookingStart, bookingEnd]:
       If candidate slot [slotStart, slotStart+duration] overlaps → remove

  6. If date is today:
     - Remove all slots where slotStart < now + bookingLeadTimeMinutes

  7. Return remaining slots sorted by time
```

### Double-booking prevention:

- When creating a booking, use a MongoDB transaction or atomic `findOneAndUpdate` with a condition:
  ```
  Check: no existing booking for same barberId + date where
    time ranges overlap AND status IN ('pending_screenshot', 'pending_review', 'confirmed')
  ```
- If a conflicting booking is found → return error "slot no longer available"
- This prevents race conditions when two clients select the same slot simultaneously

---

## SECTION 8 — ACTOR FLOWS

### 8.1 Client Bot Flow

```
/start salon_slug
    │
    ├─ New user? → Registration flow
    │   ├─ Enter first name
    │   ├─ Enter last name
    │   ├─ Enter phone number
    │   ├─ Enter district
    │   └─ Enter village
    │
    ├─ Returning user? → Main menu
    │
    ▼
Main Menu:
    ├─ 📅 Yangi band qilish (New booking)
    │   ├─ Choose barber (inline keyboard)
    │   ├─ Choose service (inline keyboard with prices)
    │   ├─ Choose date (next 14 days)
    │   ├─ Choose time slot (available slots)
    │   ├─ Confirm booking details
    │   ├─ Upload payment screenshot
    │   └─ "Kutib turing, admin tasdiqlaydi" (Wait for admin confirmation)
    │
    ├─ 🔄 Qayta band qilish (Repeat booking)
    │   ├─ Show last 5 completed bookings
    │   ├─ Select one → pre-fill barber + service
    │   └─ Choose date + time → proceed as above
    │
    ├─ 📋 Mening bandlarim (My bookings)
    │   ├─ Active bookings (pending, confirmed)
    │   └─ History (completed, cancelled, no-show)
    │
    ├─ ⭐ Sevimli sartarosh (Favorite barber)
    │   ├─ Show saved favorite for this salon
    │   └─ Quick book with favorite barber
    │
    ├─ ❌ Bekor qilish (Cancel booking)
    │   ├─ Show active bookings
    │   └─ Confirm cancellation
    │
    └─ 🔄 Salonni almashtirish (Switch salon)
        └─ Enter new salon slug or pick from used salons
```

### 8.2 Admin Bot Flow

```
/start
    │
    ├─ Not registered? → "Contact super admin"
    │
    ├─ Registered admin? → Admin menu
    │
    ▼
Admin Menu:
    ├─ 📋 Bugungi bandlar (Today's bookings)
    │   └─ List with statuses, client name, time, service
    │
    ├─ 🖼 Skrinshotlarni ko'rish (Review screenshots)
    │   ├─ Show pending_review bookings
    │   ├─ View screenshot image
    │   ├─ ✅ Tasdiqlash (Approve)
    │   └─ ❌ Rad etish (Reject) + reason
    │
    ├─ 📅 Barcha bandlar (All bookings)
    │   ├─ Filter by date
    │   └─ Filter by barber
    │
    ├─ ✅ Yakunlash (Mark completed)
    │   └─ Select confirmed booking → mark completed
    │
    ├─ 🚫 Kelmadi (Mark no-show)
    │   └─ Select confirmed booking → mark no-show
    │
    ├─ 📝 Mijoz eslatmasi (Client notes)
    │   ├─ Search client by name/phone
    │   └─ Add note (VIP, debtor, etc.)
    │
    └─ 📊 Statistika (Quick stats)
        └─ Today's summary: bookings, confirmed, pending
```

### 8.3 Salon Admin Dashboard Flow (Web)

```
Login → Dashboard
    │
    ├─ 📊 Dashboard (overview)
    │   ├─ Today's bookings count
    │   ├─ Pending screenshots count
    │   ├─ Confirmed bookings count
    │   ├─ Quick stats cards
    │   └─ Busiest hours chart
    │
    ├─ 📅 Bookings
    │   ├─ Table: all bookings with filters (date, status, barber)
    │   ├─ View booking detail
    │   ├─ Review screenshot (approve/reject)
    │   ├─ Mark complete / no-show
    │   └─ Cancel booking
    │
    ├─ 👥 Clients
    │   ├─ Client list with search
    │   ├─ Client detail (booking history, notes)
    │   └─ Add/edit client notes
    │
    ├─ 💈 Barbers
    │   ├─ Barber list
    │   ├─ Add / edit barber
    │   ├─ Set working hours
    │   └─ Activate / deactivate
    │
    ├─ ✂️ Services
    │   ├─ Service list
    │   ├─ Add / edit service
    │   ├─ Set price, duration
    │   └─ Activate / deactivate
    │
    ├─ 📊 Analytics
    │   ├─ Total clients, bookings, confirmed, cancelled, no-shows
    │   ├─ Returning clients
    │   └─ Busiest hours
    │
    └─ ⚙️ Settings
        ├─ Salon info (name, address, phone)
        ├─ Working hours
        ├─ Booking settings (lead time, advance days, screenshot expiry)
        └─ Bot welcome message
```

### 8.4 Super Admin Dashboard Flow (Web)

```
Login → Super Admin Dashboard
    │
    ├─ 📊 Platform Overview
    │   ├─ Total salons (active / inactive)
    │   ├─ Total bookings across platform
    │   ├─ Total clients
    │   └─ Recent activity
    │
    ├─ 🏪 Salons
    │   ├─ Salon list with status
    │   ├─ Create new salon (onboarding wizard)
    │   ├─ Edit salon
    │   ├─ Activate / deactivate salon
    │   └─ View salon detail + stats
    │
    ├─ 👤 Admins
    │   ├─ All admins across salons
    │   ├─ Create admin for a salon
    │   └─ Deactivate admin
    │
    ├─ 👥 All Clients
    │   ├─ Platform-wide client list
    │   └─ Block / unblock client
    │
    └─ ⚙️ Platform Settings
        └─ Global configuration
```

---

## SECTION 9 — SUPER ADMIN ONBOARDING FLOW

### Step-by-step salon creation:

```
1. Super admin opens "Create Salon" in web dashboard

2. SALON INFO FORM:
   - Salon name: "Top Chi Sartarosh"
   - Salon slug: "topchisartarosh" (auto-generated, editable)
     → Validated: lowercase, no spaces, unique
   - Bot display name: "Top Chi Sartarosh Bot"
     → This is NOT a new Telegram bot token
     → It is a label shown in the bot UI when client interacts with this salon
   - Phone: "+998 90 123 45 67"
   - Address: "Toshkent, Chilonzor tumani, ..."
   - District: "Chilonzor"
   - City: "Toshkent"

3. WORKING HOURS:
   - Set default schedule (Mon-Sat 09:00-19:00, Sun off)
   - Can be edited later

4. ADMIN ACCOUNT:
   - Admin name: "Aziz Barber"
   - Admin email: "aziz@topchi.uz"
   - Admin phone: "+998 90 123 45 67"
   - Temporary password: auto-generated or set manually
   - Role: salonadmin

5. FIRST BARBER:
   - Name: "Aziz"
   - Phone: "+998 90 123 45 67"
   - Specialties: ["haircut", "beard"]
   - Working hours: inherit from salon default

6. INITIAL SERVICES:
   - Quick-add common services:
     ☑ Soch olish (Haircut) — 30,000 UZS — 30 min
     ☑ Soqol olish (Beard) — 20,000 UZS — 20 min
     ☑ Soch + Soqol (Combo) — 45,000 UZS — 45 min
   - Can add custom services

7. REVIEW & ACTIVATE:
   - Review all details
   - Click "Create & Activate Salon"
   - Salon is now live
   - Deep link generated: t.me/barberbotuz?start=topchisartarosh
   - Admin receives login credentials
```

---

## SECTION 10 — REST API DESIGN

### Auth

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/auth/login` | Admin login (email + password → JWT) |
| POST | `/api/auth/me` | Get current admin from JWT |
| POST | `/api/auth/change-password` | Change own password |

### Salons

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons` | List all salons (super admin) |
| GET | `/api/salons/:id` | Get salon detail |
| POST | `/api/salons` | Create salon (super admin) |
| PUT | `/api/salons/:id` | Update salon |
| PATCH | `/api/salons/:id/status` | Activate/deactivate salon |
| GET | `/api/salons/slug/:slug` | Resolve salon by slug (used by bot) |

### Admins

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/admins` | List admins (filtered by salonId for salon admin) |
| POST | `/api/admins` | Create admin (super admin creates salon admins) |
| PUT | `/api/admins/:id` | Update admin |
| PATCH | `/api/admins/:id/status` | Activate/deactivate admin |

### Barbers

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/barbers` | List barbers |
| GET | `/api/salons/:salonId/barbers/:id` | Get barber detail |
| POST | `/api/salons/:salonId/barbers` | Create barber |
| PUT | `/api/salons/:salonId/barbers/:id` | Update barber |
| PATCH | `/api/salons/:salonId/barbers/:id/status` | Activate/deactivate |

### Services

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/services` | List services |
| POST | `/api/salons/:salonId/services` | Create service |
| PUT | `/api/salons/:salonId/services/:id` | Update service |
| PATCH | `/api/salons/:salonId/services/:id/status` | Activate/deactivate |

### Clients

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/clients` | List salon clients |
| GET | `/api/clients/:id` | Get client detail |
| PATCH | `/api/clients/:id/block` | Block/unblock client (super admin) |

### Bookings

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/bookings` | List bookings (filters: date, status, barber) |
| GET | `/api/salons/:salonId/bookings/:id` | Get booking detail |
| POST | `/api/salons/:salonId/bookings` | Create booking (from bot or admin) |
| PATCH | `/api/salons/:salonId/bookings/:id/screenshot` | Upload screenshot |
| PATCH | `/api/salons/:salonId/bookings/:id/review` | Approve or reject screenshot |
| PATCH | `/api/salons/:salonId/bookings/:id/status` | Mark completed / no-show / cancel |
| GET | `/api/salons/:salonId/bookings/slots` | Get available slots (query: barberId, date, serviceId) |

### Client Notes

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/clients/:clientId/notes` | Get notes for a client |
| POST | `/api/salons/:salonId/clients/:clientId/notes` | Add a note |
| DELETE | `/api/salons/:salonId/notes/:id` | Delete a note |

### Analytics

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/analytics/overview` | Dashboard stats |
| GET | `/api/salons/:salonId/analytics/busiest-hours` | Busiest hours data |
| GET | `/api/analytics/platform` | Platform-wide stats (super admin) |

### Settings

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/salons/:salonId/settings` | Get salon settings |
| PUT | `/api/salons/:salonId/settings` | Update salon settings |

---

## SECTION 11 — MONOREPO FOLDER STRUCTURE

```
barberbot/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── index.ts                 # Express app entry
│   │   │   ├── app.ts                   # Express app setup
│   │   │   ├── routes/
│   │   │   │   ├── index.ts             # Route aggregator
│   │   │   │   ├── auth.routes.ts
│   │   │   │   ├── salon.routes.ts
│   │   │   │   ├── admin.routes.ts
│   │   │   │   ├── barber.routes.ts
│   │   │   │   ├── service.routes.ts
│   │   │   │   ├── booking.routes.ts
│   │   │   │   ├── client.routes.ts
│   │   │   │   ├── note.routes.ts
│   │   │   │   ├── analytics.routes.ts
│   │   │   │   └── settings.routes.ts
│   │   │   ├── controllers/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── salon.controller.ts
│   │   │   │   ├── admin.controller.ts
│   │   │   │   ├── barber.controller.ts
│   │   │   │   ├── service.controller.ts
│   │   │   │   ├── booking.controller.ts
│   │   │   │   ├── client.controller.ts
│   │   │   │   ├── note.controller.ts
│   │   │   │   ├── analytics.controller.ts
│   │   │   │   └── settings.controller.ts
│   │   │   ├── services/                # Business logic layer
│   │   │   │   ├── booking.service.ts
│   │   │   │   ├── slot.service.ts
│   │   │   │   ├── upload.service.ts
│   │   │   │   └── analytics.service.ts
│   │   │   ├── middleware/
│   │   │   │   ├── auth.middleware.ts    # JWT verification
│   │   │   │   ├── role.middleware.ts    # Role-based access
│   │   │   │   ├── salon.middleware.ts   # salonId injection
│   │   │   │   ├── validate.middleware.ts # Zod validation
│   │   │   │   └── error.middleware.ts   # Global error handler
│   │   │   ├── jobs/
│   │   │   │   ├── reminder.job.ts      # Cron: send reminders
│   │   │   │   └── expiry.job.ts        # Cron: expire stale bookings
│   │   │   └── lib/
│   │   │       ├── cloudinary.ts
│   │   │       └── telegram.ts          # Send messages via bot API
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── web/
│   │   ├── src/
│   │   │   ├── main.tsx                 # React entry
│   │   │   ├── App.tsx                  # Router setup
│   │   │   ├── api/                     # API client (axios)
│   │   │   │   ├── client.ts            # Axios instance with JWT
│   │   │   │   ├── auth.api.ts
│   │   │   │   ├── salon.api.ts
│   │   │   │   ├── booking.api.ts
│   │   │   │   ├── barber.api.ts
│   │   │   │   ├── service.api.ts
│   │   │   │   ├── client.api.ts
│   │   │   │   ├── analytics.api.ts
│   │   │   │   └── settings.api.ts
│   │   │   ├── components/
│   │   │   │   ├── layout/
│   │   │   │   │   ├── AppLayout.tsx
│   │   │   │   │   ├── Sidebar.tsx
│   │   │   │   │   ├── Header.tsx
│   │   │   │   │   └── ProtectedRoute.tsx
│   │   │   │   ├── shared/
│   │   │   │   │   ├── DataTable.tsx
│   │   │   │   │   ├── StatCard.tsx
│   │   │   │   │   ├── StatusBadge.tsx
│   │   │   │   │   ├── ConfirmDialog.tsx
│   │   │   │   │   ├── FileUpload.tsx
│   │   │   │   │   ├── DateFilter.tsx
│   │   │   │   │   └── Pagination.tsx
│   │   │   │   └── domain/
│   │   │   │       ├── BookingTable.tsx
│   │   │   │       ├── ScreenshotReview.tsx
│   │   │   │       ├── BarberForm.tsx
│   │   │   │       ├── ServiceForm.tsx
│   │   │   │       ├── SalonForm.tsx
│   │   │   │       ├── ClientNotes.tsx
│   │   │   │       └── AnalyticsCharts.tsx
│   │   │   ├── pages/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── BookingsPage.tsx
│   │   │   │   ├── BookingDetailPage.tsx
│   │   │   │   ├── ClientsPage.tsx
│   │   │   │   ├── ClientDetailPage.tsx
│   │   │   │   ├── BarbersPage.tsx
│   │   │   │   ├── ServicesPage.tsx
│   │   │   │   ├── AnalyticsPage.tsx
│   │   │   │   ├── SettingsPage.tsx
│   │   │   │   ├── superadmin/
│   │   │   │   │   ├── SalonsPage.tsx
│   │   │   │   │   ├── SalonCreatePage.tsx
│   │   │   │   │   ├── SalonDetailPage.tsx
│   │   │   │   │   ├── AdminsPage.tsx
│   │   │   │   │   ├── PlatformClientsPage.tsx
│   │   │   │   │   └── PlatformDashboardPage.tsx
│   │   │   │   └── NotFoundPage.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.ts
│   │   │   │   ├── useBookings.ts
│   │   │   │   └── usePagination.ts
│   │   │   ├── store/
│   │   │   │   └── authStore.ts         # Zustand
│   │   │   └── lib/
│   │   │       └── utils.ts
│   │   ├── index.html
│   │   ├── tailwind.config.ts
│   │   ├── vite.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── client-bot/
│   │   ├── src/
│   │   │   ├── index.ts                 # Bot entry
│   │   │   ├── bot.ts                   # Bot setup + middleware
│   │   │   ├── scenes/
│   │   │   │   ├── registration.scene.ts
│   │   │   │   ├── salon-select.scene.ts
│   │   │   │   ├── barber-select.scene.ts
│   │   │   │   ├── service-select.scene.ts
│   │   │   │   ├── date-select.scene.ts
│   │   │   │   ├── slot-select.scene.ts
│   │   │   │   ├── booking-confirm.scene.ts
│   │   │   │   ├── screenshot-upload.scene.ts
│   │   │   │   ├── booking-history.scene.ts
│   │   │   │   ├── repeat-booking.scene.ts
│   │   │   │   └── favorite-barber.scene.ts
│   │   │   ├── commands/
│   │   │   │   ├── start.command.ts
│   │   │   │   ├── help.command.ts
│   │   │   │   ├── bookings.command.ts
│   │   │   │   └── cancel.command.ts
│   │   │   ├── keyboards/
│   │   │   │   ├── main-menu.keyboard.ts
│   │   │   │   ├── barber.keyboard.ts
│   │   │   │   ├── service.keyboard.ts
│   │   │   │   ├── date.keyboard.ts
│   │   │   │   └── slot.keyboard.ts
│   │   │   ├── middleware/
│   │   │   │   ├── session.middleware.ts
│   │   │   │   └── auth.middleware.ts    # Check client registration
│   │   │   └── lib/
│   │   │       └── messages.ts          # Bot text messages (uz/ru)
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── admin-bot/
│       ├── src/
│       │   ├── index.ts
│       │   ├── bot.ts
│       │   ├── scenes/
│       │   │   ├── auth.scene.ts
│       │   │   ├── today-bookings.scene.ts
│       │   │   ├── screenshot-review.scene.ts
│       │   │   ├── booking-manage.scene.ts
│       │   │   ├── client-notes.scene.ts
│       │   │   └── stats.scene.ts
│       │   ├── commands/
│       │   │   ├── start.command.ts
│       │   │   └── help.command.ts
│       │   ├── keyboards/
│       │   │   └── admin-menu.keyboard.ts
│       │   └── lib/
│       │       └── messages.ts
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── types/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── salon.types.ts
│   │   │   ├── admin.types.ts
│   │   │   ├── barber.types.ts
│   │   │   ├── client.types.ts
│   │   │   ├── service.types.ts
│   │   │   ├── booking.types.ts
│   │   │   └── common.types.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── constants/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── booking-status.ts
│   │   │   ├── roles.ts
│   │   │   ├── note-types.ts
│   │   │   └── limits.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── validators/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── salon.validator.ts
│   │   │   ├── booking.validator.ts
│   │   │   ├── barber.validator.ts
│   │   │   ├── service.validator.ts
│   │   │   ├── auth.validator.ts
│   │   │   └── common.validator.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── utils/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── date.utils.ts
│   │   │   ├── phone.utils.ts
│   │   │   ├── slug.utils.ts
│   │   │   └── format.utils.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── db/
│   │   ├── src/
│   │   │   ├── index.ts                 # connectDB + export models
│   │   │   ├── connection.ts
│   │   │   ├── models/
│   │   │   │   ├── salon.model.ts
│   │   │   │   ├── admin.model.ts
│   │   │   │   ├── barber.model.ts
│   │   │   │   ├── client.model.ts
│   │   │   │   ├── service.model.ts
│   │   │   │   ├── booking.model.ts
│   │   │   │   ├── client-note.model.ts
│   │   │   │   ├── reminder-log.model.ts
│   │   │   │   └── salon-settings.model.ts
│   │   │   └── seed/
│   │   │       └── seed.ts              # Dev seed data
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── config/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   └── env.ts                   # Typed env config
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── eslint-config/
│   │   ├── index.js
│   │   └── package.json
│   │
│   └── tsconfig/
│       ├── base.json
│       ├── node.json
│       ├── react.json
│       └── package.json
│
├── .env
├── .env.example
├── .gitignore
├── package.json                          # Root workspace config
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

### What stays app-specific vs shared:

| Code | Location | Reason |
|------|----------|--------|
| Express route handlers | `apps/api` | API-specific logic |
| React components | `apps/web` | Frontend-specific |
| Telegraf scenes / commands | `apps/client-bot`, `apps/admin-bot` | Bot-specific UX |
| TypeScript interfaces | `packages/types` | Used by all apps |
| Zod validation schemas | `packages/validators` | Shared: API middleware + React forms + bot input |
| Mongoose models | `packages/db` | Shared: API + bots |
| Date/phone/slug helpers | `packages/utils` | Generic utilities |
| Enums (statuses, roles) | `packages/constants` | Referenced everywhere |
| Env config | `packages/config` | Single source of truth |

---

## SECTION 12 — FRONTEND PAGE STRUCTURE

### Routes:

```
/login                          → LoginPage

--- Salon Admin Routes ---
/dashboard                      → DashboardPage
/bookings                       → BookingsPage
/bookings/:id                   → BookingDetailPage
/clients                        → ClientsPage
/clients/:id                    → ClientDetailPage
/barbers                        → BarbersPage
/services                       → ServicesPage
/analytics                      → AnalyticsPage
/settings                       → SettingsPage

--- Super Admin Routes ---
/admin/dashboard                → PlatformDashboardPage
/admin/salons                   → SalonsPage
/admin/salons/create            → SalonCreatePage
/admin/salons/:id               → SalonDetailPage
/admin/admins                   → AdminsPage
/admin/clients                  → PlatformClientsPage
```

### Layouts:

```
AppLayout
├── Sidebar (role-aware navigation)
│   ├── Salon admin sees: Dashboard, Bookings, Clients, Barbers, Services, Analytics, Settings
│   └── Super admin sees: Platform Dashboard, Salons, Admins, Clients + all salon admin routes
├── Header (salon name, admin name, logout)
└── Main content area
```

### Key components:

**Shared components:**
- `DataTable` — reusable table with sorting, pagination, search
- `StatCard` — number + label + optional trend
- `StatusBadge` — colored badge for booking/salon statuses
- `ConfirmDialog` — modal for destructive actions
- `FileUpload` — drag-and-drop file upload
- `DateFilter` — date range picker for filtering
- `Pagination` — page navigation

**Domain components:**
- `BookingTable` — booking-specific table with status filters
- `ScreenshotReview` — image viewer + approve/reject buttons
- `BarberForm` — form for creating/editing barber
- `ServiceForm` — form for creating/editing service
- `SalonForm` — multi-step salon creation form (super admin)
- `ClientNotes` — note list + add note form
- `AnalyticsCharts` — bar chart for busiest hours, stat cards

### Dashboard widgets:

```
DashboardPage
├── Row: 4 StatCards
│   ├── Today's Bookings
│   ├── Pending Screenshots
│   ├── Confirmed Today
│   └── Total Clients
├── Row: BookingTable (today, last 10)
└── Row: BusiestHoursChart
```

---

## SECTION 13 — BOT STRUCTURE (Telegraf Scenes)

### Client Bot Scenes:

```
Stage (Telegraf Scenes.WizardScene / Scenes.BaseScene)
│
├── RegistrationScene (WizardScene)
│   Step 1: Ask first name
│   Step 2: Ask last name
│   Step 3: Ask phone (share contact button)
│   Step 4: Ask district
│   Step 5: Ask village
│   Step 6: Save client → show main menu
│
├── SalonSelectScene (BaseScene)
│   - Triggered by /start <slug> or "Switch salon"
│   - Resolve slug → load salon
│   - If no slug → show list of previously used salons
│   - Set session.salonId
│
├── BarberSelectScene (BaseScene)
│   - Load active barbers for session.salonId
│   - Show inline keyboard: barber names
│   - Set session.barberId
│   - → ServiceSelectScene
│
├── ServiceSelectScene (BaseScene)
│   - Load active services for session.salonId
│   - Show inline keyboard: "name - price UZS"
│   - Set session.serviceId + session.serviceDuration + session.servicePrice
│   - → DateSelectScene
│
├── DateSelectScene (BaseScene)
│   - Show next 14 available days as inline keyboard
│   - Set session.bookingDate
│   - → SlotSelectScene
│
├── SlotSelectScene (BaseScene)
│   - Calculate available slots for barberId + date + serviceDuration
│   - Show as inline keyboard: "14:00", "14:30", ...
│   - Set session.slotTime
│   - → BookingConfirmScene
│
├── BookingConfirmScene (BaseScene)
│   - Show summary: salon, barber, service, date, time, price
│   - Confirm button → create booking (status: pending_screenshot)
│   - → ScreenshotUploadScene
│
├── ScreenshotUploadScene (BaseScene)
│   - "Please upload payment screenshot"
│   - Wait for photo message
│   - Upload to Cloudinary
│   - Update booking.screenshotUrl, status → pending_review
│   - Notify admin (via admin bot or Telegram message)
│   - "Your screenshot is under review. We will notify you."
│
├── BookingHistoryScene (BaseScene)
│   - Show client's bookings for current salon
│   - Paginated list with statuses
│
├── RepeatBookingScene (BaseScene)
│   - Show last 5 completed bookings
│   - Client picks one → pre-fill barber + service
│   - → DateSelectScene (with pre-filled data)
│
└── FavoriteBarberScene (BaseScene)
    - Show current favorite barber (if set)
    - Option to set/change favorite
    - Quick book with favorite → ServiceSelectScene
```

### Admin Bot Scenes:

```
Stage
│
├── AuthScene (WizardScene)
│   Step 1: Ask phone number (share contact)
│   Step 2: Look up Admin by phone → verify
│   Step 3: Store admin session
│
├── TodayBookingsScene (BaseScene)
│   - Query today's bookings for admin's salon
│   - Show as list with status badges
│
├── ScreenshotReviewScene (BaseScene)
│   - Load pending_review bookings
│   - Show one at a time: client, service, time, screenshot photo
│   - Buttons: ✅ Approve | ❌ Reject
│   - On reject → ask for reason
│   - Notify client of result
│
├── BookingManageScene (BaseScene)
│   - Select booking by date/client
│   - Actions: Mark completed, Mark no-show, Cancel
│
├── ClientNotesScene (WizardScene)
│   Step 1: Search client by name or phone
│   Step 2: Show client's existing notes
│   Step 3: Add note (type selection + text)
│
└── StatsScene (BaseScene)
    - Show quick stats: today's count, confirmed, pending, etc.
```

---

## SECTION 14 — REMINDER LOGIC

### How reminders work:

1. **Cron job** runs every 15 minutes inside the API process (`node-cron`)

2. **24-hour reminder query:**
   ```
   Find bookings where:
     status = 'confirmed'
     AND reminderSent24h = false
     AND startDateTime BETWEEN (now + 23h) AND (now + 25h)
   ```

3. **1-hour reminder query:**
   ```
   Find bookings where:
     status = 'confirmed'
     AND reminderSent1h = false
     AND startDateTime BETWEEN (now + 45min) AND (now + 75min)
   ```

4. **Send reminder:**
   - Use Telegram Bot API: `bot.telegram.sendMessage(chatId, message)`
   - Message includes: salon name, barber, service, date, time
   - Mark `reminderSent24h` or `reminderSent1h` = true
   - Log to `ReminderLog` collection

5. **Retry strategy:**
   - If send fails (network error, chat not found), log error in `ReminderLog`
   - Set `retryCount += 1`
   - Next cron cycle will pick it up again (because flag is still false)
   - Max retries: 3 — after 3 failures, mark flag true anyway and log final failure
   - Do NOT retry for "chat not found" or "bot blocked" errors — mark as permanent failure

---

## SECTION 15 — ANALYTICS LOGIC

### Queries (all scoped by salonId):

```javascript
// Total clients
Client.countDocuments({ registeredSalonIds: salonId })

// Total bookings
Booking.countDocuments({ salonId })

// Confirmed bookings
Booking.countDocuments({ salonId, status: 'confirmed' })
// + also count 'completed' as they were confirmed

// Cancelled bookings
Booking.countDocuments({ salonId, status: 'cancelled' })

// No-show count
Booking.countDocuments({ salonId, status: 'no_show' })

// Returning clients (clients with 2+ completed bookings)
Booking.aggregate([
  { $match: { salonId, status: { $in: ['completed', 'confirmed'] } } },
  { $group: { _id: '$clientId', count: { $sum: 1 } } },
  { $match: { count: { $gte: 2 } } },
  { $count: 'returning' }
])

// Busiest hours
Booking.aggregate([
  { $match: { salonId, status: { $in: ['confirmed', 'completed'] } } },
  { $group: {
      _id: { $substr: ['$startTime', 0, 2] },  // extract hour
      count: { $sum: 1 }
  }},
  { $sort: { count: -1 } }
])
```

### Date range filtering:
- All analytics endpoints accept optional `from` and `to` query params
- Default: last 30 days
- Filter by `createdAt` or `startDateTime` depending on metric

---

## SECTION 16 — VALIDATION RULES

### Phone:
- Must start with `+998`
- Must be 13 characters total: `+998XXXXXXXXX`
- Regex: `^\+998[0-9]{9}$`
- Normalize: strip spaces, dashes before validation

### Slug:
- Lowercase letters, numbers, hyphens only
- 3-50 characters
- Regex: `^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$`
- Must be unique (check DB before creating)

### Booking time:
- Cannot book in the past
- Cannot book earlier than `bookingLeadTimeMinutes` from now
- Cannot book further than `maxAdvanceBookingDays` in the future
- Slot must be within barber's working hours
- Slot must not overlap with existing bookings

### Screenshot upload:
- Must be image: JPEG, PNG (Telegram photo messages)
- Max file size: 10MB (Telegram's limit)
- Must upload within `screenshotExpiryMinutes` of booking creation
- One screenshot per booking (re-upload replaces previous)

### Service duration:
- Must be multiple of 5 (or salon's slotIntervalMinutes)
- Minimum: 10 minutes
- Maximum: 240 minutes

### Inactive salon:
- If salon `isActive: false`, client bot should show "Bu salon hozir ishlamayapti"
- No new bookings allowed
- Existing confirmed bookings remain valid

### Inactive barber:
- If barber `isActive: false`, don't show in barber selection
- Existing confirmed bookings with this barber remain valid
- Don't allow new bookings

### Invalid booking state transitions:
- Reject any status change that violates the state machine in Section 6
- Example: cannot go from `completed` back to `confirmed`
- Example: cannot go from `expired` to `pending_review`

---

## SECTION 17 — EDGE CASES

| Edge Case | Handling |
|-----------|----------|
| User uploads screenshot after expiry | If booking is `expired`, allow client to create a new booking. Do not re-open expired bookings. |
| Duplicate screenshot submission | Allow re-upload only if booking is in `pending_screenshot` or `rejected` status. Replace old screenshot URL. |
| Booking expires without screenshot | Cron job runs every 5 minutes: find bookings where `status = 'pending_screenshot'` AND `expiresAt < now`. Set status to `expired`. Free the slot. |
| Barber is deleted or deactivated | Soft-delete only (`isActive: false`). Existing confirmed bookings remain. New bookings blocked. Show message in bot. |
| Salon is inactive | Block all new bookings. Show "salon is currently unavailable" in bot. Dashboard still accessible for admin. |
| User tries to book past time | Slot calculation already filters out past slots. If somehow submitted, API validates and rejects. |
| Two users attempt same slot | Use atomic MongoDB operation: `findOneAndUpdate` with condition that no conflicting booking exists. Second request fails with "slot taken". |
| Reminder fails | Retry up to 3 times across cron cycles. After 3 failures, mark as failed in log. Do not block other reminders. |
| Admin rejects screenshot | Booking status → `rejected`. Client gets notification: "Screenshot rejected: [reason]. Please re-upload." Client can upload new screenshot → status → `pending_review`. |
| Service becomes inactive after booking | Existing bookings remain valid (price was snapshot at booking time). Service just won't appear for new bookings. |
| Client blocks the bot | Reminder send will fail. Log the error. No retry for "Forbidden: bot was blocked by the user". |
| Admin tries to approve already-cancelled booking | API validates state transition. Return error. |
| Same client books same barber at overlapping time | Slot calculation excludes occupied slots. If race condition, atomic DB check prevents it. |

---

## SECTION 18 — MVP DEVELOPMENT ORDER

### Phase 1: Foundation (Days 1-3)
- Monorepo setup (pnpm + Turborepo)
- Shared packages: `tsconfig`, `eslint-config`, `config`, `types`, `constants`
- MongoDB connection (`packages/db`)
- All Mongoose models
- Environment config

### Phase 2: Core API (Days 4-7)
- Express app boilerplate
- Auth (JWT login, middleware)
- Salon CRUD endpoints
- Admin CRUD endpoints
- Barber CRUD endpoints
- Service CRUD endpoints
- Global error handling
- Zod validation middleware

### Phase 3: Booking Engine (Days 8-10)
- Slot calculation service
- Booking creation endpoint
- Screenshot upload to Cloudinary
- Screenshot review endpoints (approve/reject)
- Booking status transitions (complete, cancel, no-show)
- Booking expiry cron job

### Phase 4: Web Dashboard - Auth & Layout (Days 11-13)
- React + Vite + TailwindCSS setup
- Login page + auth flow
- AppLayout with Sidebar + Header
- Protected routes + role-based routing
- API client (Axios with JWT interceptor)

### Phase 5: Web Dashboard - Salon Admin (Days 14-18)
- Dashboard page (stats cards)
- Bookings page (table + filters + detail)
- Screenshot review UI
- Clients page + detail
- Barbers page (CRUD)
- Services page (CRUD)
- Settings page

### Phase 6: Web Dashboard - Super Admin (Days 19-21)
- Platform dashboard
- Salons list + create salon wizard
- Admins management
- Platform clients list

### Phase 7: Client Telegram Bot (Days 22-27)
- Telegraf setup
- Registration scene
- Salon selection (deep link)
- Barber → Service → Date → Slot → Confirm flow
- Screenshot upload scene
- Booking history
- Repeat booking
- Favorite barber
- Main menu keyboard

### Phase 8: Admin Telegram Bot (Days 28-30)
- Telegraf setup
- Admin auth scene
- Today's bookings
- Screenshot review scene
- Mark complete / no-show
- Client notes
- Quick stats

### Phase 9: Reminders & Polish (Days 31-33)
- Reminder cron job
- Reminder log
- Analytics endpoints + dashboard charts
- Client notes endpoints + UI
- Edge case handling

### Phase 10: Testing & Launch Prep (Days 34-36)
- End-to-end flow testing
- Bot UX polish (messages, keyboards)
- Error handling review
- Seed data for demo
- Deployment setup

---

## SECTION 19 — CODE GENERATION PLAN

Implementation order for coding:

```
1.  Monorepo foundation
    → pnpm-workspace.yaml, turbo.json, root package.json, .gitignore, .env.example

2.  packages/tsconfig
    → base.json, node.json, react.json

3.  packages/eslint-config
    → Shared ESLint rules

4.  packages/config
    → Env loader with dotenv, typed config export

5.  packages/types
    → All TypeScript interfaces and enums

6.  packages/constants
    → Booking statuses, roles, note types, limits

7.  packages/utils
    → Date, phone, slug, format utilities

8.  packages/validators
    → Zod schemas for all entities

9.  packages/db
    → MongoDB connection, all Mongoose models

10. apps/api — foundation
    → Express app, middleware stack, error handler

11. apps/api — auth
    → Login, JWT, auth middleware, role middleware

12. apps/api — salon endpoints
    → CRUD + slug resolution

13. apps/api — admin endpoints
    → CRUD with salon scoping

14. apps/api — barber endpoints

15. apps/api — service endpoints

16. apps/api — booking endpoints
    → Slot calculation, create, status transitions

17. apps/api — screenshot endpoints
    → Cloudinary upload, review (approve/reject)

18. apps/api — client & note endpoints

19. apps/api — analytics endpoints

20. apps/api — settings endpoints

21. apps/api — cron jobs
    → Booking expiry, reminders

22. apps/web — foundation
    → Vite + React + TailwindCSS + router + auth store

23. apps/web — layout & auth
    → AppLayout, Sidebar, Header, LoginPage, ProtectedRoute

24. apps/web — dashboard + booking pages

25. apps/web — barber + service pages

26. apps/web — client pages + notes

27. apps/web — analytics page

28. apps/web — settings page

29. apps/web — super admin pages

30. apps/client-bot — foundation
    → Telegraf setup, session, middleware

31. apps/client-bot — registration + salon select

32. apps/client-bot — booking flow (barber → slot → confirm)

33. apps/client-bot — screenshot upload

34. apps/client-bot — history, repeat, favorite

35. apps/admin-bot — foundation + auth

36. apps/admin-bot — review + manage scenes

37. Integration testing & polish
```

---

## SECTION 20 — WHAT TO BUILD FIRST

### First working milestone: "One salon, one booking, manual confirm"

Build these in order to get a demo-able product ASAP:

1. Monorepo + shared packages (types, constants, config, db)
2. All Mongoose models
3. API with auth + salon + barber + service + booking endpoints
4. Slot calculation engine
5. Client bot: register → pick barber → pick service → pick slot → confirm → upload screenshot
6. Admin bot: view pending screenshots → approve/reject
7. Web dashboard: login → see bookings → review screenshots

**This gives you:**
- A working Telegram booking flow
- Screenshot upload to Cloudinary
- Admin review via bot AND web
- One functional salon end-to-end

Everything else (analytics, notes, repeat booking, reminders, super admin wizard) is enhancement on top of this core.

---

## SECTION 21 — PACKAGE LIST

### Root (`package.json`):

```json
{
  "devDependencies": {
    "turbo": "^2.x",
    "typescript": "^5.x"
  }
}
```

### `apps/api`:

```
dependencies:
  express
  cors
  helmet
  morgan
  jsonwebtoken
  bcryptjs
  cloudinary
  multer
  node-cron
  @barberbot/config
  @barberbot/db
  @barberbot/types
  @barberbot/constants
  @barberbot/validators
  @barberbot/utils

devDependencies:
  @types/express
  @types/cors
  @types/morgan
  @types/jsonwebtoken
  @types/bcryptjs
  @types/multer
  @types/node-cron
  tsx (for dev server)
  @barberbot/tsconfig
  @barberbot/eslint-config
```

### `apps/web`:

```
dependencies:
  react
  react-dom
  react-router-dom
  axios
  zustand
  date-fns
  recharts (for analytics charts)
  @barberbot/types
  @barberbot/constants
  @barberbot/validators

devDependencies:
  vite
  @vitejs/plugin-react
  tailwindcss
  postcss
  autoprefixer
  @types/react
  @types/react-dom
  @barberbot/tsconfig
  @barberbot/eslint-config
```

### `apps/client-bot`:

```
dependencies:
  telegraf
  @barberbot/config
  @barberbot/db
  @barberbot/types
  @barberbot/constants
  @barberbot/utils

devDependencies:
  tsx
  @barberbot/tsconfig
  @barberbot/eslint-config
```

### `apps/admin-bot`:

```
dependencies:
  telegraf
  @barberbot/config
  @barberbot/db
  @barberbot/types
  @barberbot/constants
  @barberbot/utils

devDependencies:
  tsx
  @barberbot/tsconfig
  @barberbot/eslint-config
```

### `packages/db`:

```
dependencies:
  mongoose
  @barberbot/types
  @barberbot/constants
  @barberbot/config
```

### `packages/validators`:

```
dependencies:
  zod
  @barberbot/types
  @barberbot/constants
```

### `packages/config`:

```
dependencies:
  dotenv
```

### `packages/utils`:

```
dependencies:
  date-fns
```

---

## SECTION 22 — ENVIRONMENT VARIABLES

```env
# ===== Database =====
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/barberbot?retryWrites=true&w=majority

# ===== JWT =====
JWT_SECRET=your-jwt-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# ===== API =====
API_PORT=4000
API_URL=http://localhost:4000
NODE_ENV=development

# ===== Web =====
WEB_URL=http://localhost:3000

# ===== Telegram Bots =====
CLIENT_BOT_TOKEN=123456:ABC-your-client-bot-token
ADMIN_BOT_TOKEN=789012:DEF-your-admin-bot-token

# ===== Cloudinary =====
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# ===== Timezone =====
DEFAULT_TIMEZONE=Asia/Tashkent

# ===== Reminders =====
REMINDER_CRON_INTERVAL=*/15 * * * *
REMINDER_MAX_RETRIES=3

# ===== Booking Defaults =====
DEFAULT_BOOKING_LEAD_TIME_MINUTES=60
DEFAULT_MAX_ADVANCE_BOOKING_DAYS=14
DEFAULT_SCREENSHOT_EXPIRY_MINUTES=30
DEFAULT_SLOT_INTERVAL_MINUTES=30

# ===== Super Admin Seed =====
SUPER_ADMIN_EMAIL=admin@barberbot.uz
SUPER_ADMIN_PASSWORD=change-this-password
SUPER_ADMIN_NAME=Platform Admin
SUPER_ADMIN_PHONE=+998901234567
```

---

## FINAL RECOMMENDATIONS

### Monorepo tool: **pnpm + Turborepo**

| Tool | Why |
|------|-----|
| **pnpm** | Fastest installs, strict isolation, excellent workspace support. Better than npm workspaces for production. |
| **Turborepo** | Simple config, smart caching, parallel builds. Lighter than Nx. Perfect for a team of 1-3 developers. |

### Workspace config:

**`pnpm-workspace.yaml`:**
```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

**`turbo.json`:**
```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "type-check": {
      "dependsOn": ["^build"]
    }
  }
}
```

### Package naming:

All shared packages use the `@barberbot/` scope:
- `@barberbot/types`
- `@barberbot/constants`
- `@barberbot/validators`
- `@barberbot/utils`
- `@barberbot/db`
- `@barberbot/config`
- `@barberbot/eslint-config`
- `@barberbot/tsconfig`

### Dev workflow:

```bash
# Install all dependencies
pnpm install

# Run everything in dev mode
pnpm turbo dev

# Run only API
pnpm turbo dev --filter=api

# Run API + client bot
pnpm turbo dev --filter=api --filter=client-bot

# Build all
pnpm turbo build

# Lint all
pnpm turbo lint
```

### Deployment strategy (MVP):

| Component | Deploy to | Why |
|-----------|-----------|-----|
| API | Railway / Render / VPS | Simple Node.js hosting |
| Web | Vercel / Netlify | Free tier, auto-deploy |
| Client Bot | Same VPS as API | Shares DB connection |
| Admin Bot | Same VPS as API | Shares DB connection |
| MongoDB | MongoDB Atlas | Free tier (M0) for MVP |
| Cloudinary | Cloudinary free tier | 25GB storage free |

For MVP, run API + both bots on the same server as separate processes (or use PM2 to manage them). This keeps costs minimal — a single $5-10/month VPS can handle early traffic.
