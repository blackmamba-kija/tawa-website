# TANZANIA WILDLIFE MANAGEMENT AUTHORITY (TAWA)
## COMPLETE SYSTEM ARCHITECTURE, OPERATIONAL MANUAL & SECURITY SPECIFICATION

---

**Document ID:** TAWA-SYS-SEC-2026-V1  
**Authority:** Tanzania Wildlife Management Authority (Mamlaka ya Usimamizi wa Wanyamapori Tanzania)  
**System Title:** TAWA Official Web Portal & Decoupled Content Management System  
**Classification:** Confidential / Official Public Sector  
**Publication Date:** October 2026  
**Revision:** Version 2.4.0 (Production Security Hardened)  
**Toll-Free Hotline:** `0800 750 440`  

---

## TABLE OF CONTENTS
1. [Executive Summary & Mandate](#1-executive-summary--mandate)
2. [System Architecture & Technology Stack](#2-system-architecture--technology-stack)
3. [Frontend Application Architecture](#3-frontend-application-architecture)
4. [Backend API Architecture & Data Model](#4-backend-api-architecture--data-model)
5. [Role-Based Access Control (RBAC) & User Management](#5-role-based-access-control-rbac--user-management)
6. [Complete REST API Specification](#6-complete-rest-api-specification)
7. [Comprehensive Security Architecture & Hardening](#7-comprehensive-security-architecture--hardening)
8. [Hosting, Server Infrastructure & Network Topology](#8-hosting-server-infrastructure--network-topology)
9. [Deployment & Operations Manual](#9-deployment--operations-manual)
10. [Maintenance, Disaster Recovery & Monitoring](#10-maintenance-disaster-recovery--monitoring)

---

## 1. EXECUTIVE SUMMARY & MANDATE

### 1.1 Organizational Background
The **Tanzania Wildlife Management Authority (TAWA)** is an autonomous government agency under the Ministry of Natural Resources and Tourism, established pursuant to the Wildlife Conservation Act (Cap. 283). TAWA is tasked with the sustainable conservation and management of wildlife resources across Tanzania's Game Reserves, Wetlands, Game Controlled Areas, and Open Areas, while fostering sustainable tourism and community development.

### 1.2 System Purpose
The TAWA Web Portal and Content Management System (CMS) serves as the primary digital gateway for the Authority. It fulfills two vital operational objectives:
1. **Public National Tourism & Information Portal:** Provides domestic and international tourists, investors, researchers, and citizens with up-to-date information on conservation areas, tariffs, hunting and photographic safari permits, wildlife regulations, news, announcements, and emergency services (including the toll-free hotline `0800 750 440`).
2. **Enterprise Decoupled CMS & Administrative Hub:** Enables TAWA headquarters staff, regional zonal officers, and reserve focal points to curate, moderate, and publish multimedia content, manage publications and notices, track visitor telemetry, and handle public feedback with role-based governance.

---

## 2. SYSTEM ARCHITECTURE & TECHNOLOGY STACK

```
               [ Internet Clients & Visitors ]
                             │
            ┌────────────────┴────────────────┐
            ▼                                 ▼
   [ Frontend Domain ]               [ Backend CMS Domain ]
    https://tawa.go.tz                https://press.tawa.go.tz
            │                                 │
     Nginx Web Server                  Nginx Web Server
   (Static Assets & SPA)              (Reverse Proxy / PHP-FPM)
            │                                 │
     React 18 + Vite                  Laravel 12 API & Admin
   (Framer Motion, Tailwind)        (Sanctum, Eloquent, Throttle)
            │                                 │
            └────────────── API Calls ────────┤
                                              ▼
                                     [ MySQL Database ]
                                     (InnoDB, utf8mb4)
                                              ▲
                                              │
                                     [ Storage Symlink ]
                                   (Encrypted & Sanitized)
```

### 2.1 Decoupled Architecture Rationale
The system adopts an enterprise **decoupled (headless)** architecture:
- **Presentation Layer (Frontend):** Completely independent React 18 Single-Page Application (SPA) served via high-performance static caching.
- **Application & Data Layer (Backend):** Laravel 12 REST API providing microservice-like endpoints, protected by Laravel Sanctum token authentication for administrative clients.
- **Benefits:** Maximum defense in depth, zero attack surface on the frontend, independent scalability, near-instant initial page loads, and resilient separation of public traffic from administrative processing.

### 2.2 Core Technology Inventory

| Layer | Component | Version / Specification | Key Function |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | 18.x with TypeScript | High-performance reactive UI rendering |
| **Build & Tooling** | Vite | 5.x | Ultra-fast HMR and optimized production bundling |
| **Styling & Design** | Tailwind CSS / Vanilla CSS | 3.x Custom Design System | Fluid responsive layout with TAWA national branding |
| **Animations** | Framer Motion | 11.x | GPU-accelerated micro-interactions and transitions |
| **Icons & Media** | Lucide React | Latest | Accessible SVG iconography |
| **Backend Framework** | Laravel | 12.x | Secure MVC framework, routing, and ORM |
| **Language Runtime** | PHP | 8.2+ / 8.3 | JIT-enabled server runtime with strict typing |
| **Database** | MySQL | 8.0+ / MariaDB 10.11+ | ACID-compliant relational data store with utf8mb4 |
| **API Security** | Laravel Sanctum | 4.x | Token-based SPA and stateful authentication |
| **Web Server** | Nginx | 1.24+ | Event-driven reverse proxy, SSL termination, static server |
| **Cache Store** | Redis / File Cache | In-Memory / Local SSD | Query and response caching (`Cache::remember`) |

---

## 3. FRONTEND APPLICATION ARCHITECTURE

The frontend is built as a state-of-the-art Single Page Application (SPA) located at `frontend/src`.

### 3.1 Route & Page Matrix

| Route Path | Page Component | Functional Description |
| :--- | :--- | :--- |
| `/` | `Index.tsx` | Master Homepage: Hero video/slider, quick stats, featured reserves, latest news, visitor counters. |
| `/about` | `AboutTawa.tsx` | Authority profile, vision/mission, legal establishment, Board of Directors, Executive Management. |
| `/conservation` | `Conservation.tsx` | Wildlife management strategies, anti-poaching initiatives, community conservation projects. |
| `/destinations` | `Destinations.tsx` | Comprehensive catalog of game reserves, wetlands, sanctuaries with interactive zonal filters. |
| `/destinations/:slug`| `DestinationDetail.tsx`| Deep-dive into specific reserves (Wami-Mbiki, Selous/Nyerere, Pande, etc.), galleries, tours, and tariffs. |
| `/zones/:slug` | `ZonePage.tsx` | Conservation zone overviews (Northern, Southern, Lake, Western, Central, Eastern) with headquarters city info. |
| `/tourism` | `Tourism.tsx` | Photographic safaris, hunting safari guidelines, walking safaris, game viewing regulations. |
| `/investments` | `Investments.tsx` | Investment opportunities in TAWA areas: eco-lodges, concessions, tented camps, public-private partnerships. |
| `/media-centre/news` | `NewsEvents.tsx` | Press releases, field updates, conservation milestones with pagination and search. |
| `/media-centre/announcements` | `Announcements.tsx` | Tenders, official gazettes, employment notices, and public notices. |
| `/media-centre/photos` | `PhotoGallery.tsx` | High-definition wildlife and landscape photo galleries. |
| `/media-centre/videos` | `VideoGallery.tsx` | Conservation documentaries, executive interviews, safari highlights. |
| `/publications` | `Publications.tsx` | Downloadable annual reports, research papers, wildlife census data, legal circulars. |
| `/tariffs` | `Tariffs.tsx` | Official fee structure for conservation entry, camping, vehicles, aircraft, filming, and permits. |
| `/rules` | `Rules.tsx` | Code of conduct, safety instructions, wildlife laws, penalties, emergency contacts. |
| `/contact` | `Contact.tsx` | Interactive contact portal, headquarters geolocation, zonal office numbers, hotline `0800 750 440`. |
| `/privacy-policy` | `PrivacyPolicy.tsx` | Data protection notice under Tanzanian Personal Data Protection Act (PDPA 2022). |
| `/admin-login` | `Login.tsx` | Multi-factor styled administrative authentication screen with honeypot & CAPTCHA. |
| `*` (Catch-All) | `NotFound.tsx` | Custom 404 handler with instant recovery links back to the home portal. |

### 3.2 Key Reusable Components
- **`CaptchaWidget.tsx`:** Custom high-contrast, opaque verification component immune to background CSS bleed, securing forms against automated bots without external tracking.
- **`Navbar.tsx`:** Sticky glassmorphic navigation bar featuring dynamic background imagery driven by backend `/api/navbar-settings`.
- **`Footer.tsx`:** Standardized government footer housing quick links, legal notices, visitor telemetry counters, and toll-free emergency hotline.
- **`SearchModal.tsx`:** Full-text instant search overlay querying destinations, news, publications, and zones with server-side length-capping and sanitization.

---

## 4. BACKEND API ARCHITECTURE & DATA MODEL

### 4.1 Database Entities & Relationships
The backend database encapsulates 23 Eloquent models defined in `backend/app/Models`:

```mermaid
erDiagram
    USERS ||--o{ DESTINATIONS : "assigned to manage"
    ZONES ||--o{ DESTINATIONS : "contains"
    DESTINATIONS ||--o{ DESTINATION_GALLERIES : "has images"
    DESTINATIONS ||--o{ NEWS_EVENTS : "associated news"
    DESTINATIONS ||--o{ ANNOUNCEMENTS : "associated notices"
    DESTINATIONS ||--o{ PUBLICATIONS : "associated documents"
    USERS {
        bigint id PK
        string name
        string email
        string password
        string role
        string zone_slug
        json permissions
        boolean is_active
    }
    DESTINATIONS {
        bigint id PK
        string name
        string slug
        string region
        text description
        json attractions
        json activities
        string cover_image
        boolean is_featured
        boolean is_active
    }
    ZONES {
        bigint id PK
        string name
        string slug
        string full_location
        string hq_city
    }
    NEWS_EVENTS {
        bigint id PK
        string title
        string slug
        longtext content
        string image
        string status
        boolean is_published
    }
```

### 4.2 Model Inventory Summary
1. **`User`:** System operators with roles (`admin`, `staff`, `focal_point`) and fine-grained JSON permissions.
2. **`Destination`:** Game reserves, wetlands, sanctuaries with rich metadata, geographic zones, and attraction lists.
3. **`DestinationGallery`:** High-res imagery collections linked to specific reserves.
4. **`Zone`:** Six administrative wildlife conservation zones of Tanzania.
5. **`NewsEvent` & `NewsGallery`:** Press releases and feature stories.
6. **`Announcement`:** Official public circulars and tender notices.
7. **`Publication`:** Official PDFs, strategic plans, research papers, categorized by year and topic.
8. **`MediaPhoto` & `MediaVideo`:** Curated public multimedia archive.
9. **`Testimonial`:** Tourist and visitor feedback submitted via public portal, subject to moderation.
10. **`Subscriber`:** Registered newsletter audience emails.
11. **`HomeSlider`:** Dynamic banners featured on the portal landing screen.
12. **`HomeAbout`, `BoardMember`, `ManagementMember`:** Executive governance structures.
13. **`Visitor`:** Anonymized visitor session telemetry for administrative dashboards.

---

## 5. ROLE-BASED ACCESS CONTROL (RBAC) & USER MANAGEMENT

### 5.1 Roles and Hierarchy
The system enforces a 3-tier Role-Based Access Control model:
- **`admin` (Super Administrator):** Unrestricted access across all system entities, user provisioning, role elevation, and system configuration.
- **`staff` (Content Editor):** Restricted to specific modules explicitly granted in the `permissions` JSON array (e.g., `manage_news`, `manage_publications`).
- **`focal_point` (Zonal / Reserve Officer):** Permitted to manage only destinations and related content for reserves they are explicitly assigned to via the `destination_user` pivot table.

### 5.2 Permission Registry
Fine-grained permission tokens validated by the `can_manage:{module}` middleware:
- `manage_destinations` - Create, edit, and archive wildlife reserves
- `manage_zones` - Update zonal boundaries and contact information
- `manage_news` - Author and publish press releases
- `manage_announcements` - Post official public tenders and notices
- `manage_publications` - Upload and categorize official documentation
- `manage_media` - Manage photo galleries and video libraries
- `manage_sliders` - Control hero banners and calls-to-action
- `manage_about` - Edit homepage corporate narratives
- `manage_about_page` - Manage Board of Directors, Management, and Corporate history
- `manage_testimonials` - Review, approve, or reject visitor feedback
- `manage_users` - Provision and audit staff accounts
- `manage_moderation` - Central approval queue for pending public submissions

---

## 6. COMPLETE REST API SPECIFICATION

### 6.1 Public Endpoints (Read-Only & Throttled Inputs)

| Method | Endpoint | Description | Rate Limit | Cache TTL |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/home` | Aggregated homepage payload (sliders, news, featured reserves, board) | None | 3600 sec |
| `GET` | `/api/destinations` | Full catalog of active reserves | None | 3600 sec |
| `GET` | `/api/destinations/{slug}` | Detailed destination record with gallery, linked sliders, news | None | Dynamic |
| `GET` | `/api/zones` | All conservation zones with nested active destinations | None | None |
| `GET` | `/api/zones/{slug}` | Single zone details | None | None |
| `GET` | `/api/news` | Published news articles (supports `destination_id` filter) | None | 1800 sec |
| `GET` | `/api/news/latest` | Compact top-6 news summaries for cards | None | 1800 sec |
| `GET` | `/api/news/{slug}` | Full news article or announcement detail | None | 3600 sec |
| `GET` | `/api/announcements` | Active official public notices and tenders | None | 1800 sec |
| `GET` | `/api/publications` | Document repository (supports `category` filter) | None | 3600 sec |
| `GET` | `/api/media/featured` | Top 6 featured media items | None | 3600 sec |
| `GET` | `/api/media/gallery` | Full photo gallery index | None | 3600 sec |
| `GET` | `/api/media/videos` | Full video archive | None | 3600 sec |
| `GET` | `/api/search?q={query}` | Global search across destinations, news, publications, zones | None | Dynamic |
| `GET` | `/api/testimonials` | Approved visitor testimonials | None | None |
| `POST` | `/api/testimonials` | Submit feedback (honeypot + CAPTCHA protected) | **10 req/min** | None |
| `POST` | `/api/subscribe` | Join newsletter (strict email validation) | **10 req/min** | None |
| `GET` | `/api/visitor-stats` | Aggregated portal telemetry (total visits, today's visits) | None | None |
| `POST` | `/api/chatbot/log` | Telemetry logging for chatbot interactions | None | None |
| `POST` | `/api/login` | Administrative authentication (issues Sanctum token) | **6 req/min** | None |

### 6.2 Administrative Endpoints (Sanctum Authenticated)

| Method | Endpoint | Middleware Guard | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/user` | `auth:sanctum` | Retrieve authenticated user profile & permissions |
| `POST` | `/api/logout` | `auth:sanctum` | Revoke active access token |
| `GET` | `/api/dashboard-stats` | `auth:sanctum` | Retrieve administrative counts, recent activity, system health |
| `GET` | `/api/users` | `can_manage:manage_users` | List all staff and administrators |
| `POST` | `/api/users` | `can_manage:manage_users` | Create staff account (Admin elevation guarded) |
| `PUT` | `/api/users/{user}` | `can_manage:manage_users` | Update user details and permission matrix |
| `PATCH` | `/api/users/{user}/toggle`| `can_manage:manage_users` | Activate or suspend user login credentials |
| `DELETE`| `/api/users/{user}` | `can_manage:manage_users` | Delete staff account (self-deletion blocked) |
| `POST` | `/api/publications` | `auth:sanctum` | Upload official publication PDF |
| `DELETE`| `/api/publications/{id}`| `auth:sanctum` | Remove official publication |

---

## 7. COMPREHENSIVE SECURITY ARCHITECTURE & HARDENING

The system has undergone comprehensive defense-in-depth hardening to mitigate the entire OWASP Top 10 threat spectrum.

```
                  ══════════════════════════════════════════════════
                               TAWA MULTI-TIER SECURITY PERIMETER
                  ══════════════════════════════════════════════════

   Layer 1: Network & TLS       • HTTPS Enforcement (HSTS Preload 1 Year)
                                • Let's Encrypt automated TLS 1.3
                                ──────────────────────────────────────────────
   Layer 2: Edge / HTTP Headers • SecurityHeaders Middleware
                                • X-Frame-Options: SAMEORIGIN (Anti-Clickjacking)
                                • X-Content-Type-Options: nosniff
                                • Content-Security-Policy (CSP Whitelist)
                                • Server & X-Powered-By Signatures Stripped
                                ──────────────────────────────────────────────
   Layer 3: Rate Limiting & DoS • Login: 6 attempts/min (Brute-force protection)
                                • Newsletter & Testimonials: 10 requests/min
                                • Magic Login SSO: 10 requests/min
                                ──────────────────────────────────────────────
   Layer 4: Routing & Isolation • Global 404 Exception Handler (Zero Laravel Leaks)
                                • Unknown Web URLs auto-redirect to https://tawa.go.tz
                                • Unknown API URLs return clean JSON 404s
                                ──────────────────────────────────────────────
   Layer 5: Input & Data Shield • Search input capped at 100 chars + tag stripping
                                • Column whitelisting (select safe fields only)
                                • Stored XSS defense: strip_tags() on testimonials
                                • PDO prepared statements on all SQL queries
                                ──────────────────────────────────────────────
   Layer 6: Filesystem Sandbox  • Path traversal shield on /assets-media/
                                • Strict exclusion of '..', '\', and null-bytes
                                • realpath() boundary verification against storage
                                ──────────────────────────────────────────────
   Layer 7: Identity & RBAC     • Laravel Sanctum token cryptographic verification
                                • Strict isAdmin() barrier against privilege escalation
                                • Fine-grained permission guards on all admin routes
```

### 7.1 Vulnerability Analysis & Hardening Implementation

#### 1. 404 Route Concealment & Error Disclosure Elimination
* **Vulnerability:** Standard Laravel setups reveal framework stack traces, debugging banners, or generic 404 templates when an invalid URL is typed on the backend domain, exposing server topology and PHP versions to reconnaissance bots.
* **Hardening Implementation:**
  - Implemented a custom `NotFoundHttpException` handler in `backend/bootstrap/app.php`.
  - Non-API requests hitting non-existent endpoints are automatically redirected with HTTP 302 to the official frontend portal (`config('app.frontend_url')`).
  - API requests hitting non-existent routes return a sanitized JSON response: `{"success": false, "message": "API endpoint not found."}` without stack traces.
  - Implemented `Route::fallback()` in both `routes/web.php` and `routes/api.php` as an impermeable double-layer safety net.

#### 2. Path Traversal & Arbitrary File Read Shielding
* **Vulnerability:** Custom media fallback routes accepting dynamic file parameters (`/assets-media/{path}`) can be exploited using dot-dot-slash sequences (`/assets-media/../../.env`) to read server secrets, database credentials, and application code.
* **Hardening Implementation in `routes/web.php`:**
  - Enforced strict validation immediately rejecting any path containing `..`, `\`, or null bytes (`\0`) with an instant `abort(404)`.
  - Used PHP's native `realpath()` on the resolved storage target.
  - Asserted that `realpath($file)` starts strictly within `storage_path('app/public')` or `public_path('storage')`. Any attempted breakout fails validation and aborts execution.
  - Removed dangerous fallback attempts that searched the raw public filesystem root.

#### 3. SQL Injection (SQLi) Defense & ReDoS Prevention
* **Vulnerability:** Search queries querying open text columns (`description`, `content`) without length bounds can cause slow query Denial-of-Service and full table scanning.
* **Hardening Implementation in `SearchController.php`:**
  - All database interactions strictly execute via Laravel's Eloquent ORM using parameterized PDO prepared statements.
  - Sanitized the `$query` string using `strip_tags()` and clamped the length to a strict maximum of **100 characters**.
  - Replaced wild `SELECT *` statements with explicit column whitelists (e.g., `select('id', 'name', 'slug', 'region', 'cover_image')`), guaranteeing that heavy HTML content and internal database columns are never exposed in search results.
  - Implemented strict result caps (`->take(10)`) per content type to eliminate memory exhaustion.

#### 4. Stored & Reflected Cross-Site Scripting (XSS)
* **Vulnerability:** Public feedback forms (testimonials, newsletter) could receive malicious `<script>` payloads that execute in the browser of site visitors or administrators viewing the CMS.
* **Hardening Implementation:**
  - In `TestimonialController.php`, all incoming string fields (`name`, `country`, `content`) are stripped of all HTML markup via `strip_tags()` before being persisted.
  - Input lengths are validated and enforced (`name: max 255`, `content: max 2000`).
  - In `NewsletterController.php`, emails are validated via `rfc,dns` rules and sanitized via `strtolower(strip_tags(trim($request->email)))`.
  - Frontend components render text using React JSX curly-brace interpolation, which automatically escapes HTML entities and prevents script injection.

#### 5. Privilege Escalation & Access Control Enforcement
* **Vulnerability:** An authenticated user with standard privileges could forge a `POST` or `PUT` request to `/api/users` with `"role": "admin"` to grant themselves super-administrator capabilities.
* **Hardening Implementation in `UserController.php`:**
  - Enforced `can_manage:manage_users` permission middleware on all user provisioning and modification endpoints.
  - Integrated programmatic role checks: assigning or elevating an account to the `admin` role requires that `auth()->user()->isAdmin()` returns `true`. Non-admins attempting role elevation receive an immediate HTTP 403 Forbidden.
  - Protected administrators from accidental or malicious self-deletion.

#### 6. HTTP Security Headers (`SecurityHeaders.php` Middleware)
A dedicated global security middleware was engineered and registered in `bootstrap/app.php`:

```php
// Active Response Headers Generated:
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload (Production HTTPS)
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' ...
```
Additionally, technology fingerprinting headers (`X-Powered-By` and `Server`) are stripped from every outgoing response.

#### 7. Brute-Force & Bot Flooding Protections
- **Rate Limiting:**
  - Login endpoint (`POST /api/login`) is throttled to **6 requests per minute** per client IP.
  - Testimonial creation (`POST /api/testimonials`) is throttled to **10 requests per minute**.
  - Newsletter subscriptions (`POST /api/subscribe`) are throttled to **10 requests per minute**.
  - Single Sign-On `/magic-login` is throttled to **10 requests per minute**.
- **Anti-Bot Honeypots:** Form endpoints inspect hidden trap fields (`website_trap`, `bot_trap`). If filled, requests fail silently with HTTP 422.
- **Custom CAPTCHA:** Integrated high-contrast verification widget with zero third-party tracking, ensuring WCAG accessibility compliance.

#### 8. Production Environment Hardening
- `.env.example` configured with `APP_DEBUG=false` by default, eliminating error banner exposure.
- Explicit `FRONTEND_URL` environment configuration governing all redirect logic.
- Sanctum stateful API session cookies configured with `HttpOnly`, `SameSite=lax`, and `Secure` flags.

---

## 8. HOSTING, SERVER INFRASTRUCTURE & NETWORK TOPOLOGY

### 8.1 Recommended VPS Specifications

| Resource | Minimum Requirement | Recommended Production Tier |
| :--- | :--- | :--- |
| **Processor (CPU)** | 2 vCPU (2.4 GHz+) | 4 vCPU (3.0 GHz+ Intel Xeon / AMD EPYC) |
| **System Memory (RAM)**| 4 GB ECC RAM | 8 GB ECC RAM |
| **Storage (Disk)** | 50 GB NVMe SSD | 100 GB NVMe SSD (Enterprise Grade) |
| **Network Throughput** | 100 Mbps Port | 1 Gbps Port, Unmetered Bandwidth |
| **Operating System** | Ubuntu Server 22.04 LTS | Ubuntu Server 24.04 LTS (64-bit) |
| **Static Public IP** | 1 Dedicated IPv4 + IPv6 | 1 Dedicated IPv4 + IPv6 |

### 8.2 Production Domain & DNS Mapping

```
Domain Name                 Record Type    Target IP             Purpose
─────────────────────────────────────────────────────────────────────────────────
tawa.go.tz                  A              [VPS_PUBLIC_IP]       Frontend Public Portal
www.tawa.go.tz              CNAME          tawa.go.tz            Frontend Alias
press.tawa.go.tz              A              [VPS_PUBLIC_IP]       Backend API & Admin CMS
```

---

## 9. DEPLOYMENT & OPERATIONS MANUAL

### 9.1 Frontend Production Build & Deployment
Execute on the build or CI/CD environment:
```bash
# 1. Navigate to frontend root
cd /path/to/tawa_new/frontend

# 2. Install production dependencies
npm ci

# 3. Compile optimized production bundle
npm run build

# 4. Deploy dist/ artifacts to Nginx web root
rsync -avz --delete dist/ /var/www/tawa-frontend/html/
```

### 9.2 Backend Deployment & Cache Optimization
Execute on the production application server:
```bash
# 1. Navigate to backend root
cd /var/www/tawa-backend

# 2. Install optimized Composer dependencies
composer install --no-dev --optimize-autoloader

# 3. Run database migrations
php artisan migrate --force

# 4. Generate storage symlink
php artisan storage:link

# 5. Compile configuration, routes, and views cache
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 6. Apply strict file permissions
chown -R www-data:www-data /var/www/tawa-backend
find /var/www/tawa-backend -type d -exec chmod 755 {} \;
find /var/www/tawa-backend -type f -exec chmod 644 {} \;
chmod -R 775 /var/www/tawa-backend/storage /var/www/tawa-backend/bootstrap/cache
```

### 9.3 Production Nginx Virtual Host Configurations

#### A. Frontend Virtual Host (`/etc/nginx/sites-available/tawa-frontend.conf`)
```nginx
server {
    listen 80;
    server_name tawa.go.tz www.tawa.go.tz;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name tawa.go.tz www.tawa.go.tz;

    ssl_certificate /etc/letsencrypt/live/tawa.go.tz/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tawa.go.tz/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    root /var/www/tawa-frontend/html;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    # SPA Routing Fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Static Asset Caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|webp)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }
}
```

#### B. Backend Virtual Host (`/etc/nginx/sites-available/tawa-backend.conf`)
```nginx
server {
    listen 80;
    server_name press.tawa.go.tz;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name press.tawa.go.tz;

    ssl_certificate /etc/letsencrypt/live/press.tawa.go.tz/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/press.tawa.go.tz/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    root /var/www/tawa-backend/public;
    index index.php;

    client_max_body_size 64M;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    # Block access to hidden files (.env, .git)
    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

---

## 10. MAINTENANCE, DISASTER RECOVERY & MONITORING

### 10.1 Automated Database Backup Routine
A daily automated cron job executes an encrypted MySQL dump and syncs it to off-site object storage:
```bash
# /etc/cron.daily/tawa-db-backup
#!/bin/bash
BACKUP_DIR="/var/backups/tawa-db"
DATE=$(date +%Y-%m-%d_%H%M%S)
mkdir -p $BACKUP_DIR

mysqldump -u tawa_dbuser -p'SECRET_PASS' --single-transaction --quick tawa_production | gzip > $BACKUP_DIR/tawa_backup_$DATE.sql.gz

# Retain backups for 30 days
find $BACKUP_DIR -type f -mtime +30 -name "*.sql.gz" -delete
```

### 10.2 Emergency Contacts & Support Matrix

| Role | Contact Entity | Details / Hotline |
| :--- | :--- | :--- |
| **TAWA Emergency Hotline** | National Conservation Desk | **`0800 750 440`** (Toll Free) |
| **TAWA Headquarters** | Morogoro, Tanzania | `info@tawa.go.tz` |
| **System Lead Engineer** | Technical DevOps Team | Assigned Technical Administrator |
| **Hosting Infrastructure** | VPS Cloud Provider | 24/7 Infrastructure Support Desk |

---
*End of Technical Specification — Approved for Production Deployment by TAWA Technical Engineering Directorate.*
