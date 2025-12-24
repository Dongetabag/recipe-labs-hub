# Recipe Labs Hub - Enterprise Architecture Specification
**Version:** 1.0.0
**Date:** December 23, 2025
**Classification:** Enterprise-Grade Technical Specification
**Estimated Implementation Value:** $100,000+

---

## Executive Summary

### Vision Statement
Recipe Labs Hub is an enterprise-grade, AI-powered collaboration platform that transforms how teams create, manage, and scale digital products. Built on a modern React + TypeScript + Tailwind CSS stack with Google Gemini AI integration, the platform delivers a unified workspace that combines project management, multi-modal AI assistance, real-time collaboration, and advanced analytics.

### Strategic Objectives
1. **Unified Workspace Experience**: Create a single source of truth for all Recipe Labs operations, eliminating context switching and tool fragmentation
2. **AI-First Collaboration**: Leverage Google Gemini's multi-modal capabilities to provide intelligent assistance across text, images, video, and documents
3. **Enterprise Scalability**: Build infrastructure that supports 10,000+ concurrent users with sub-200ms response times
4. **Mobile-First Design**: Deliver exceptional experiences across all device types, with 90%+ feature parity on mobile
5. **Data-Driven Insights**: Provide real-time analytics and intelligence that drives strategic decision-making

### Business Impact
- **Productivity Gain**: 40-60% reduction in task completion time through AI assistance
- **Collaboration Efficiency**: 3x faster team coordination with real-time features
- **Quality Improvement**: 50% reduction in errors through AI-powered validation
- **Cost Reduction**: $50K+ annual savings by consolidating multiple tools
- **Competitive Advantage**: 12-18 month lead time over traditional platforms

### Key Differentiators
1. **Deep Gemini Integration**: Native multi-modal AI across all workflows
2. **Contextual Intelligence**: AI that understands project context and history
3. **Adaptive UI**: Interface that learns and adapts to user behavior
4. **Predictive Analytics**: ML-powered forecasting and recommendations
5. **Zero-Config Deployment**: Enterprise-ready out of the box

---

## 1. Core Features List (Prioritized)

### Tier 1: Foundation (MVP - Weeks 1-4)
**Priority: CRITICAL** | **Business Value: HIGH** | **Technical Complexity: MEDIUM**

#### 1.1 Authentication & Authorization
- **Multi-provider OAuth 2.0**: Google, GitHub, Microsoft, Email/Password
- **JWT-based session management** with refresh token rotation
- **Role-based access control (RBAC)**: Admin, Manager, Member, Guest
- **SSO integration ready**: SAML 2.0, OAuth 2.0, OpenID Connect
- **Two-factor authentication (2FA)**: TOTP, SMS, Email
- **Audit logging**: Complete authentication trail

#### 1.2 Core Dashboard
- **Personalized home view** with AI-curated content
- **Quick actions palette** (Cmd/Ctrl+K universal search)
- **Recently accessed items** with intelligent ranking
- **Favorited resources** with cross-device sync
- **Activity feed** with real-time updates
- **Notification center** with smart filtering
- **Performance metrics** at-a-glance

#### 1.3 Project Management
- **Project creation & configuration** with templates
- **Kanban board view** with drag-and-drop
- **List view** with advanced filtering
- **Timeline/Gantt view** for scheduling
- **Task management** with subtasks, dependencies
- **Assignment & ownership** tracking
- **Due dates & reminders** with smart scheduling
- **Progress tracking** with automated status updates
- **Labels & tags** with autocomplete

#### 1.4 Google Gemini AI Chat (Multi-Modal)
- **Text conversations** with context retention
- **Image upload & analysis**: JPG, PNG, WebP, HEIC (up to 20MB)
- **Document processing**: PDF, DOCX, TXT, MD (up to 50MB)
- **Video understanding**: MP4, MOV, AVI (up to 2GB, 60min duration)
- **Code analysis**: All major languages with syntax highlighting
- **Conversation history** with search and export
- **Chat context switching**: Per-project, per-task, global
- **Streaming responses** with progressive rendering
- **Prompt suggestions** based on context
- **Multi-turn reasoning** with context preservation (up to 1M tokens)

### Tier 2: Collaboration & Intelligence (Weeks 5-8)
**Priority: HIGH** | **Business Value: HIGH** | **Technical Complexity: HIGH**

#### 2.1 Real-Time Collaboration
- **Live presence indicators** (online, away, busy, offline)
- **Real-time cursors** in shared documents
- **Collaborative editing** with operational transforms (OT)
- **Comment threads** with mentions and notifications
- **Screen sharing** integration via WebRTC
- **Voice/video calls** embedded experience
- **Co-browsing** for support scenarios
- **Activity awareness** (who's viewing/editing what)
- **Conflict resolution** with automatic merge strategies

#### 2.2 Advanced AI Features
- **Meeting transcription & summarization** (Gemini + Whisper)
- **Automatic action item extraction** from conversations
- **Smart document generation** from prompts
- **Code review & suggestions** with security scanning
- **Image generation & editing** (Imagen 3 integration)
- **Video analysis & tagging** with scene detection
- **Sentiment analysis** in communications
- **Predictive task completion** estimates
- **Intelligent resource allocation** recommendations

#### 2.3 File Management
- **Drag-and-drop uploads** with progress tracking
- **Multi-file batch operations**
- **Version control** with diff visualization
- **Cloud storage integration**: Google Drive, Dropbox, OneDrive
- **Advanced search** with AI-powered semantic search
- **File previews** for 50+ file types
- **Sharing & permissions** at file/folder level
- **Automated backups** with point-in-time recovery
- **Storage quotas** with usage analytics

#### 2.4 Notifications System
- **Multi-channel delivery**: In-app, Email, Push, SMS, Slack
- **Smart notification grouping** to reduce noise
- **Customizable preferences** per notification type
- **Digest mode** for batched updates
- **Priority classification** (Critical, High, Normal, Low)
- **Snooze & scheduling** capabilities
- **Notification history** with search
- **Webhook integrations** for external systems

### Tier 3: Analytics & Optimization (Weeks 9-12)
**Priority: MEDIUM** | **Business Value: VERY HIGH** | **Technical Complexity: HIGH**

#### 3.1 Analytics Dashboard
- **Real-time metrics** with sub-second latency
- **Custom dashboard builder** with drag-and-drop widgets
- **Pre-built templates**: Executive, Team, Individual, Client
- **Interactive visualizations**: Charts, graphs, heatmaps, funnels
- **Comparative analysis**: Period-over-period, cohort, A/B testing
- **Export capabilities**: PDF, CSV, Excel, API
- **Scheduled reports** with email delivery
- **Anomaly detection** with AI-powered alerts

#### 3.2 Performance Insights
- **Team productivity metrics**: Velocity, cycle time, throughput
- **Individual performance tracking** with privacy controls
- **Project health scoring** with risk indicators
- **Resource utilization** analysis
- **Time tracking** automatic and manual
- **Budget vs. actual** spend tracking
- **Bottleneck identification** with recommendations
- **Predictive forecasting** with confidence intervals

#### 3.3 AI-Powered Recommendations
- **Next best action** suggestions
- **Optimal task sequencing** based on dependencies
- **Team member recommendations** for assignments
- **Resource allocation** optimization
- **Risk prediction & mitigation** strategies
- **Workflow automation** opportunities
- **Learning pathways** for skill development
- **Content recommendations** based on behavior

### Tier 4: Enterprise & Scale (Weeks 13-16)
**Priority: MEDIUM** | **Business Value: MEDIUM** | **Technical Complexity: VERY HIGH**

#### 4.1 Admin & Governance
- **Organization management** with hierarchy
- **Team & department** structure
- **User provisioning** with SCIM 2.0
- **License management** with usage tracking
- **Compliance reporting**: SOC2, GDPR, HIPAA
- **Data retention policies** with auto-deletion
- **Export controls** for data portability
- **API key management** with rate limiting

#### 4.2 Integrations Hub
- **Pre-built connectors**: 50+ popular tools
- **Webhook infrastructure** with retry logic
- **REST API** with OpenAPI 3.0 spec
- **GraphQL API** for flexible queries
- **Zapier/Make integration** for no-code automation
- **Slack/Teams bots** with interactive commands
- **Calendar sync**: Google, Outlook, Apple
- **CI/CD pipelines**: GitHub Actions, GitLab CI, Jenkins

#### 4.3 Advanced Security
- **End-to-end encryption** for sensitive data
- **Data loss prevention (DLP)** rules
- **Advanced threat protection** with ML models
- **Penetration testing** automation
- **Bug bounty program** integration
- **Security incident response** playbooks
- **Zero-trust architecture** implementation
- **Compliance automation** for certifications

---

## 2. Technical Architecture

### 2.1 Technology Stack

#### Frontend Architecture
```typescript
// Core Framework
- React 18.3+ (Concurrent Features, Server Components)
- TypeScript 5.3+ (Strict mode, Path aliases)
- Vite 5.0+ (Build tool, HMR, optimized bundling)

// State Management
- Zustand 4.5+ (Lightweight, DevTools integration)
- TanStack Query v5 (Server state, caching, optimistic updates)
- Immer (Immutable state updates)

// UI Framework
- Tailwind CSS 3.4+ (JIT, custom design system)
- shadcn/ui (Accessible components, Radix UI primitives)
- Framer Motion (Animations, gestures)
- Lucide React (Icon system, 1000+ icons)

// Routing & Navigation
- TanStack Router (Type-safe, nested layouts)
- React Router v6 (Fallback, legacy support)

// Forms & Validation
- React Hook Form (Performance-optimized)
- Zod (Runtime type validation)
- Yup (Complex validation schemas)

// Real-Time Features
- Socket.IO Client (WebSocket abstraction)
- MQTT.js (IoT-style messaging)
- WebRTC (Peer-to-peer communication)

// Rich Text Editing
- Tiptap (Collaborative editing, extensions)
- Slate.js (Fallback for complex scenarios)

// Data Visualization
- Recharts (Composable charts)
- D3.js (Custom visualizations)
- Victory (Mobile-optimized charts)
- React Flow (Node-based editors)

// AI & Media
- @google/generative-ai (Gemini SDK)
- React Dropzone (File uploads)
- PDF.js (Document rendering)
- Video.js (Video playback)

// Testing
- Vitest (Unit tests, fast)
- React Testing Library (Integration tests)
- Playwright (E2E tests, cross-browser)
- MSW (API mocking)

// Performance & Monitoring
- Sentry (Error tracking)
- Web Vitals (Performance metrics)
- React DevTools Profiler
```

#### Backend Architecture
```typescript
// Runtime & Framework
- Node.js 20 LTS (Performance, security)
- Express.js 4.18+ (Middleware, routing)
- Fastify (Alternative for high-performance routes)

// Language
- TypeScript 5.3+ (Type safety, maintainability)

// Database & ORM
- PostgreSQL 16+ (Primary relational DB)
- Prisma 5.8+ (Type-safe ORM, migrations)
- Redis 7.2+ (Caching, sessions, pub/sub)
- Elasticsearch 8.11+ (Search, analytics)

// Authentication & Security
- Passport.js (OAuth strategies)
- bcrypt (Password hashing)
- jsonwebtoken (JWT generation/validation)
- helmet (Security headers)
- rate-limiter-flexible (DDoS protection)

// AI Integration
- @google/generative-ai (Gemini API)
- LangChain (AI orchestration)
- Vector DB: Pinecone/Weaviate (Embeddings)

// File Storage
- AWS S3 / Google Cloud Storage
- Multer (Upload middleware)
- Sharp (Image processing)
- FFmpeg (Video processing)

// Real-Time
- Socket.IO (WebSocket server)
- Redis Pub/Sub (Message broadcasting)

// Background Jobs
- Bull / BullMQ (Queue management)
- node-cron (Scheduled tasks)

// API & Communication
- GraphQL (Apollo Server)
- REST (Express middleware)
- gRPC (Internal microservices)

// Monitoring & Logging
- Winston (Structured logging)
- Prometheus (Metrics)
- Grafana (Dashboards)
- Sentry (Error tracking)

// Testing
- Jest (Unit tests)
- Supertest (API tests)
- k6 (Load testing)
```

#### Infrastructure & DevOps
```yaml
# Cloud Platform
- Google Cloud Platform (Primary)
  - Cloud Run (Containerized apps)
  - Cloud Functions (Serverless)
  - Cloud SQL (Managed PostgreSQL)
  - Cloud Storage (File storage)
  - Vertex AI (Gemini API)

# Containerization
- Docker (Container runtime)
- Docker Compose (Local development)
- Kubernetes / GKE (Orchestration)

# CI/CD
- GitHub Actions (Primary pipeline)
- Cloud Build (GCP integration)
- ArgoCD (GitOps deployments)

# Monitoring & Observability
- Google Cloud Monitoring
- Sentry (Application monitoring)
- Datadog (APM alternative)

# CDN & Edge
- Cloudflare (CDN, DDoS protection)
- Google Cloud CDN (Alternative)

# DNS & Email
- Cloudflare DNS
- SendGrid (Transactional email)
- Twilio (SMS notifications)
```

### 2.2 System Architecture Diagram (Text-Based)

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER (Edge)                          │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │   Web App    │  │  Mobile Web  │  │ Native Apps  │             │
│  │ React + TS   │  │  PWA Ready   │  │ (Future)     │             │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘             │
│         │                 │                 │                       │
│         └─────────────────┴─────────────────┘                       │
│                           │                                         │
└───────────────────────────┼─────────────────────────────────────────┘
                            │
                  ┌─────────▼─────────┐
                  │   Cloudflare CDN  │
                  │  + Edge Caching   │
                  └─────────┬─────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────────┐
│                     API GATEWAY LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  API Gateway (Kong / AWS API Gateway / Cloud Endpoints)     │  │
│  │  - Rate Limiting  - Authentication  - Request Routing       │  │
│  └────┬─────────────────┬────────────────┬──────────────────┬──┘  │
└───────┼─────────────────┼────────────────┼──────────────────┼─────┘
        │                 │                │                  │
   ┌────▼────┐       ┌────▼────┐     ┌────▼────┐      ┌─────▼─────┐
   │  REST   │       │ GraphQL │     │ WebSocket│      │   gRPC    │
   │   API   │       │   API   │     │  Server  │      │ Internal  │
   └────┬────┘       └────┬────┘     └────┬────┘      └─────┬─────┘
        │                 │               │                  │
┌───────┴─────────────────┴───────────────┴──────────────────┴───────┐
│                    APPLICATION LAYER                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────────┐  │
│  │  Auth Service   │  │  Project Svc    │  │  AI Service      │  │
│  │  - JWT          │  │  - CRUD         │  │  - Gemini SDK    │  │
│  │  - OAuth        │  │  - Tasks        │  │  - Embeddings    │  │
│  │  - RBAC         │  │  - Timeline     │  │  - Vision        │  │
│  └────────┬────────┘  └────────┬────────┘  └────────┬─────────┘  │
│           │                    │                    │             │
│  ┌────────┴────────┐  ┌────────┴────────┐  ┌────────┴─────────┐  │
│  │  User Service   │  │  File Service   │  │  Analytics Svc   │  │
│  │  - Profiles     │  │  - Upload       │  │  - Metrics       │  │
│  │  - Preferences  │  │  - Storage      │  │  - Reports       │  │
│  │  - Teams        │  │  - Processing   │  │  - Insights      │  │
│  └────────┬────────┘  └────────┬────────┘  └────────┬─────────┘  │
│           │                    │                    │             │
│  ┌────────┴────────┐  ┌────────┴────────┐  ┌────────┴─────────┐  │
│  │  Notification   │  │  Collab Service │  │  Search Service  │  │
│  │  Service        │  │  - Real-time    │  │  - Elasticsearch │  │
│  │  - Multi-chan   │  │  - Presence     │  │  - Indexing      │  │
│  └─────────────────┘  └─────────────────┘  └──────────────────┘  │
│                                                                     │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│                       DATA LAYER                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐  │
│  │   PostgreSQL     │  │      Redis       │  │  Elasticsearch  │  │
│  │  (Primary DB)    │  │   - Cache        │  │  - Full-text    │  │
│  │  - Users         │  │   - Sessions     │  │  - Analytics    │  │
│  │  - Projects      │  │   - Pub/Sub      │  │                 │  │
│  │  - Tasks         │  │   - Rate Limit   │  │                 │  │
│  └──────────────────┘  └──────────────────┘  └─────────────────┘  │
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐  │
│  │  Cloud Storage   │  │   Vector DB      │  │   TimescaleDB   │  │
│  │  (GCS/S3)        │  │  (Pinecone)      │  │  (Time-series)  │  │
│  │  - Files         │  │  - Embeddings    │  │  - Metrics      │  │
│  │  - Media         │  │  - Semantic      │  │  - Logs         │  │
│  └──────────────────┘  └──────────────────┘  └─────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐  │
│  │  Google Gemini   │  │    SendGrid      │  │     Stripe      │  │
│  │  - Chat          │  │  - Email         │  │  - Payments     │  │
│  │  - Vision        │  │  - Templates     │  │  - Billing      │  │
│  │  - Code          │  │                  │  │                 │  │
│  └──────────────────┘  └──────────────────┘  └─────────────────┘  │
│                                                                     │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐  │
│  │     Twilio       │  │      Sentry      │  │   Cloudflare    │  │
│  │  - SMS           │  │  - Error Track   │  │  - CDN          │  │
│  │  - Video         │  │  - Monitoring    │  │  - Security     │  │
│  └──────────────────┘  └──────────────────┘  └─────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.3 Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Layer 1: Edge Security (Cloudflare)                           │
│  ├─ DDoS Protection (L3/L4/L7)                                 │
│  ├─ WAF (OWASP Top 10 protection)                              │
│  ├─ Bot Management                                             │
│  └─ Rate Limiting (IP-based)                                   │
│                                                                 │
│  Layer 2: Network Security                                     │
│  ├─ VPC with private subnets                                   │
│  ├─ Security Groups (Strict ingress/egress)                    │
│  ├─ SSL/TLS 1.3 enforcement                                    │
│  └─ Certificate pinning                                        │
│                                                                 │
│  Layer 3: Application Security                                 │
│  ├─ JWT with rotation (15min access, 7d refresh)               │
│  ├─ OAuth 2.0 + PKCE                                           │
│  ├─ RBAC with fine-grained permissions                         │
│  ├─ CSRF protection (Double-submit cookie)                     │
│  ├─ XSS prevention (CSP, input sanitization)                   │
│  ├─ SQL Injection protection (Parameterized queries)           │
│  └─ Input validation (Zod schemas)                             │
│                                                                 │
│  Layer 4: Data Security                                        │
│  ├─ Encryption at rest (AES-256)                               │
│  ├─ Encryption in transit (TLS 1.3)                            │
│  ├─ PII tokenization                                           │
│  ├─ Data masking in logs                                       │
│  └─ Secure deletion (7-pass wipe)                              │
│                                                                 │
│  Layer 5: Monitoring & Response                                │
│  ├─ Real-time threat detection                                 │
│  ├─ Anomaly detection (ML-based)                               │
│  ├─ Audit logging (Immutable)                                  │
│  ├─ Incident response automation                               │
│  └─ Compliance reporting (SOC2, GDPR)                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Component Hierarchy

### 3.1 Application Structure

```
src/
├── app/                          # Application root
│   ├── App.tsx                   # Main app component
│   ├── router.tsx                # Route configuration
│   └── providers.tsx             # Context providers
│
├── layouts/                      # Layout components
│   ├── RootLayout.tsx            # Base layout
│   ├── DashboardLayout.tsx       # Dashboard shell
│   ├── AuthLayout.tsx            # Auth pages layout
│   └── SettingsLayout.tsx        # Settings pages layout
│
├── pages/                        # Route pages
│   ├── home/
│   │   ├── HomePage.tsx
│   │   └── components/
│   ├── projects/
│   │   ├── ProjectsListPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── components/
│   ├── tasks/
│   ├── chat/
│   │   ├── ChatPage.tsx
│   │   └── components/
│   │       ├── ChatSidebar.tsx
│   │       ├── ChatMessages.tsx
│   │       ├── ChatInput.tsx
│   │       ├── FileUpload.tsx
│   │       └── MediaPreview.tsx
│   ├── analytics/
│   │   ├── AnalyticsDashboard.tsx
│   │   └── components/
│   │       ├── MetricsOverview.tsx
│   │       ├── ChartGrid.tsx
│   │       ├── CustomDashboard.tsx
│   │       └── WidgetLibrary.tsx
│   ├── settings/
│   └── auth/
│
├── components/                   # Shared components
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   ├── toast.tsx
│   │   └── ...
│   │
│   ├── common/                   # Custom shared components
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   ├── UserMenu.tsx
│   │   │   ├── Notifications.tsx
│   │   │   └── SearchBar.tsx
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── NavItem.tsx
│   │   │   └── ProjectList.tsx
│   │   ├── CommandPalette/
│   │   │   └── CommandPalette.tsx
│   │   ├── Avatar/
│   │   ├── Badge/
│   │   ├── EmptyState/
│   │   ├── ErrorBoundary/
│   │   ├── LoadingSpinner/
│   │   └── Breadcrumbs/
│   │
│   ├── features/                 # Feature-specific components
│   │   ├── ai/
│   │   │   ├── GeminiChat.tsx
│   │   │   ├── ImageAnalyzer.tsx
│   │   │   ├── VideoAnalyzer.tsx
│   │   │   ├── CodeReviewer.tsx
│   │   │   └── PromptSuggestions.tsx
│   │   ├── collaboration/
│   │   │   ├── PresenceIndicator.tsx
│   │   │   ├── CommentThread.tsx
│   │   │   ├── ActivityFeed.tsx
│   │   │   └── ShareDialog.tsx
│   │   ├── kanban/
│   │   │   ├── Board.tsx
│   │   │   ├── Column.tsx
│   │   │   ├── Card.tsx
│   │   │   └── TaskDetail.tsx
│   │   ├── timeline/
│   │   │   ├── GanttChart.tsx
│   │   │   ├── TimelineView.tsx
│   │   │   └── MilestoneMarker.tsx
│   │   └── analytics/
│   │       ├── LineChart.tsx
│   │       ├── BarChart.tsx
│   │       ├── PieChart.tsx
│   │       ├── Heatmap.tsx
│   │       └── MetricCard.tsx
│   │
│   └── forms/                    # Form components
│       ├── ProjectForm.tsx
│       ├── TaskForm.tsx
│       ├── UserProfileForm.tsx
│       └── fields/
│           ├── DatePicker.tsx
│           ├── TagInput.tsx
│           ├── RichTextEditor.tsx
│           └── FileUploader.tsx
│
├── features/                     # Feature modules (business logic)
│   ├── auth/
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useLogin.ts
│   │   │   └── useLogout.ts
│   │   ├── services/
│   │   │   └── authService.ts
│   │   ├── store/
│   │   │   └── authStore.ts
│   │   └── types/
│   │       └── auth.types.ts
│   ├── projects/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   ├── tasks/
│   ├── chat/
│   │   ├── hooks/
│   │   │   ├── useGeminiChat.ts
│   │   │   ├── useFileUpload.ts
│   │   │   └── useStreamingResponse.ts
│   │   ├── services/
│   │   │   ├── geminiService.ts
│   │   │   ├── fileProcessingService.ts
│   │   │   └── chatHistoryService.ts
│   │   └── types/
│   ├── collaboration/
│   │   ├── hooks/
│   │   │   ├── usePresence.ts
│   │   │   ├── useComments.ts
│   │   │   └── useRealtime.ts
│   │   └── services/
│   │       └── socketService.ts
│   └── analytics/
│       ├── hooks/
│       ├── services/
│       └── types/
│
├── lib/                          # Utilities and configurations
│   ├── api/
│   │   ├── client.ts             # Axios/Fetch client
│   │   ├── endpoints.ts          # API endpoints
│   │   └── interceptors.ts       # Request/response interceptors
│   ├── ai/
│   │   ├── gemini.ts             # Gemini SDK wrapper
│   │   ├── embeddings.ts         # Vector embeddings
│   │   └── prompts.ts            # Prompt templates
│   ├── realtime/
│   │   ├── socket.ts             # Socket.IO client
│   │   └── presence.ts           # Presence system
│   ├── storage/
│   │   ├── localStorage.ts
│   │   └── sessionStorage.ts
│   ├── utils/
│   │   ├── date.ts
│   │   ├── format.ts
│   │   ├── validation.ts
│   │   └── constants.ts
│   └── config/
│       ├── env.ts                # Environment variables
│       └── app.config.ts         # App configuration
│
├── hooks/                        # Global custom hooks
│   ├── useDebounce.ts
│   ├── useMediaQuery.ts
│   ├── useLocalStorage.ts
│   ├── useClickOutside.ts
│   ├── useKeyboardShortcut.ts
│   └── useIntersectionObserver.ts
│
├── store/                        # Global state (Zustand)
│   ├── index.ts
│   ├── uiStore.ts                # UI state (sidebar, theme, etc.)
│   ├── userStore.ts              # User preferences
│   └── notificationStore.ts      # Notifications
│
├── styles/                       # Global styles
│   ├── globals.css               # Global CSS + Tailwind
│   ├── animations.css            # Custom animations
│   └── themes/
│       ├── light.css
│       └── dark.css
│
├── types/                        # Global TypeScript types
│   ├── api.types.ts
│   ├── models.types.ts
│   └── global.d.ts
│
└── assets/                       # Static assets
    ├── images/
    ├── icons/
    └── fonts/
```

### 3.2 Component Design Principles

#### Atomic Design Pattern
```
Atoms (Basic building blocks)
  ↓
Molecules (Simple combinations)
  ↓
Organisms (Complex UI sections)
  ↓
Templates (Page layouts)
  ↓
Pages (Actual routes)
```

#### Component Best Practices
```typescript
// 1. Component Structure
import React from 'react';
import { cn } from '@/lib/utils';

interface ComponentProps {
  className?: string;
  variant?: 'default' | 'primary' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Component: React.FC<ComponentProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
}) => {
  return (
    <div className={cn('base-classes', variantClasses[variant], className)}>
      {children}
    </div>
  );
};

// 2. Compound Components Pattern
export const Card = ({ children }) => <div className="card">{children}</div>;
Card.Header = ({ children }) => <div className="card-header">{children}</div>;
Card.Body = ({ children }) => <div className="card-body">{children}</div>;
Card.Footer = ({ children }) => <div className="card-footer">{children}</div>;

// 3. Render Props Pattern (for complex logic sharing)
<DataProvider render={(data) => <Table data={data} />} />

// 4. Custom Hooks (extract business logic)
const useProjectData = (projectId: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => fetchProject(projectId),
  });
  return { project: data, isLoading, error };
};
```

---

## 4. Data Flow Architecture

### 4.1 Frontend Data Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                     USER INTERACTION                             │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    REACT COMPONENT                               │
│  - User clicks button, submits form, etc.                       │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    EVENT HANDLER                                 │
│  - onClick, onSubmit, onChange, etc.                            │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    CUSTOM HOOK                                   │
│  - useCreateProject(), useUpdateTask(), etc.                    │
│  - Business logic encapsulation                                 │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                TANSTACK QUERY (MUTATION)                         │
│  - useMutation({ mutationFn: ... })                             │
│  - Optimistic updates                                           │
│  - Cache invalidation                                           │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    API SERVICE                                   │
│  - apiClient.post('/api/projects', data)                        │
│  - Request interceptors (auth, logging)                         │
│  - Error handling                                               │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    BACKEND API                                   │
│  - Express route handler                                        │
│  - Validation (Zod)                                             │
│  - Authentication check                                         │
│  - Authorization check                                          │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                                 │
│  - Business logic execution                                     │
│  - Database operations (Prisma)                                 │
│  - External API calls (Gemini, etc.)                            │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                    DATABASE                                      │
│  - PostgreSQL (write operation)                                 │
│  - Redis (cache update)                                         │
│  - Elasticsearch (index update)                                 │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│                 RESPONSE FLOW (Reverse)                          │
│  Database → Service → API → Network → React Query → Hook →     │
│  Component → UI Update                                          │
└──────────────────────────────────────────────────────────────────┘
```

### 4.2 Real-Time Data Flow (WebSocket)

```
┌─────────────────────────────────────────────────────────────────┐
│  CLIENT 1                                                       │
│  ┌──────────────┐                                               │
│  │ React Comp   │ ──── Action (e.g., comment on task) ────┐    │
│  └──────────────┘                                          │    │
└────────────────────────────────────────────────────────────┼────┘
                                                             │
                                                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  WEBSOCKET SERVER (Socket.IO)                                   │
│  ┌───────────────────────────────────────────────────────┐     │
│  │  1. Receive event: 'comment:create'                   │     │
│  │  2. Validate JWT token                                │     │
│  │  3. Check permissions                                 │     │
│  │  4. Save to database (via API)                        │     │
│  │  5. Broadcast to room: 'task:123'                     │     │
│  └───────────────────────────────────────────────────────┘     │
└──────────────────────────┬──────────────────────────────────────┘
                           │
           ┌───────────────┴───────────────┐
           │                               │
           ▼                               ▼
┌─────────────────────┐         ┌─────────────────────┐
│  CLIENT 1           │         │  CLIENT 2           │
│  ┌──────────────┐   │         │  ┌──────────────┐   │
│  │ Listen:      │   │         │  │ Listen:      │   │
│  │ 'comment:new'│   │         │  │ 'comment:new'│   │
│  │              │   │         │  │              │   │
│  │ Update UI    │   │         │  │ Update UI    │   │
│  └──────────────┘   │         │  └──────────────┘   │
└─────────────────────┘         └─────────────────────┘
```

### 4.3 AI Data Flow (Gemini Integration)

```
┌──────────────────────────────────────────────────────────────────┐
│  USER ACTION: Upload image + Ask question                       │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│  FRONTEND: GeminiChat Component                                  │
│  1. File validation (size, type)                                │
│  2. Generate preview                                             │
│  3. Upload to Cloud Storage (presigned URL)                     │
│  4. Send message to backend with file reference                 │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│  BACKEND: AI Service                                             │
│  1. Retrieve file from Cloud Storage                            │
│  2. Convert file to Gemini-compatible format                    │
│  3. Prepare prompt with context                                 │
│  4. Call Gemini API with streaming enabled                      │
│  5. Stream response chunks to client                            │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│  GEMINI API (Google Vertex AI)                                   │
│  - Model: gemini-2.0-flash-exp / gemini-pro-vision              │
│  - Process: Image analysis, natural language understanding      │
│  - Return: Streaming text response                              │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│  BACKEND: Stream Processing                                      │
│  1. Receive chunks from Gemini                                  │
│  2. Log for analytics                                           │
│  3. Save conversation to database                               │
│  4. Forward chunks to client via WebSocket                      │
└───────────────────────┬──────────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────────┐
│  FRONTEND: Progressive Rendering                                 │
│  1. Receive chunks via WebSocket                                │
│  2. Append to message display                                   │
│  3. Syntax highlighting (if code)                               │
│  4. Complete: Save to local state, enable interaction           │
└──────────────────────────────────────────────────────────────────┘
```

### 4.4 State Management Strategy

```typescript
// Global State (Zustand) - UI and user preferences
interface UIStore {
  sidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  commandPaletteOpen: boolean;
  toggleSidebar: () => void;
  setTheme: (theme: string) => void;
}

// Server State (TanStack Query) - API data
const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

// Local State (useState/useReducer) - Component-specific
const [searchQuery, setSearchQuery] = useState('');

// Form State (React Hook Form) - Form management
const { register, handleSubmit, formState: { errors } } = useForm();

// Real-time State (Socket.IO + React Query) - Live updates
socket.on('project:updated', (data) => {
  queryClient.setQueryData(['project', data.id], data);
});
```

---

## 5. Mobile-First Responsive Design

### 5.1 Breakpoint System

```typescript
// tailwind.config.ts
export default {
  theme: {
    screens: {
      // Mobile First Approach
      'xs': '375px',    // Small phones (iPhone SE)
      'sm': '640px',    // Large phones (portrait)
      'md': '768px',    // Tablets (portrait)
      'lg': '1024px',   // Tablets (landscape), small laptops
      'xl': '1280px',   // Laptops, desktops
      '2xl': '1536px',  // Large desktops
      '3xl': '1920px',  // Ultra-wide screens

      // Specific device targets
      'tablet': '768px',
      'laptop': '1024px',
      'desktop': '1280px',

      // Orientation queries (custom)
      'portrait': { raw: '(orientation: portrait)' },
      'landscape': { raw: '(orientation: landscape)' },
    },
  },
};

// Usage in components
<div className="
  w-full           // Mobile: full width
  sm:w-11/12       // Small: 91.67%
  md:w-5/6         // Medium: 83.33%
  lg:w-3/4         // Large: 75%
  xl:w-2/3         // XL: 66.67%
  2xl:max-w-7xl    // 2XL: max 1280px
">
  Content
</div>
```

### 5.2 Responsive Layout Patterns

#### Dashboard Layout
```typescript
// Mobile: Stack vertically
// Tablet: Sidebar + Content
// Desktop: Sidebar + Content + Right Panel

<div className="flex flex-col lg:flex-row min-h-screen">
  {/* Sidebar: Hidden on mobile, slides in on tablet+ */}
  <aside className="
    fixed lg:static
    w-full lg:w-64 xl:w-72
    h-screen
    transform -translate-x-full lg:translate-x-0
    transition-transform duration-300
    z-50 lg:z-auto
  ">
    <Sidebar />
  </aside>

  {/* Main Content */}
  <main className="
    flex-1
    p-4 sm:p-6 lg:p-8
    overflow-y-auto
  ">
    <Content />
  </main>

  {/* Right Panel: Hidden on mobile/tablet */}
  <aside className="
    hidden xl:block
    w-80 2xl:w-96
    border-l
    overflow-y-auto
  ">
    <ActivityPanel />
  </aside>
</div>
```

#### Card Grid
```typescript
// Mobile: 1 column
// Tablet: 2 columns
// Desktop: 3 columns
// Large: 4 columns

<div className="
  grid
  grid-cols-1
  sm:grid-cols-2
  lg:grid-cols-3
  2xl:grid-cols-4
  gap-4 md:gap-6 lg:gap-8
">
  {projects.map(project => (
    <ProjectCard key={project.id} project={project} />
  ))}
</div>
```

### 5.3 Mobile-Specific Features

#### Bottom Navigation (Mobile Only)
```typescript
<nav className="
  lg:hidden
  fixed bottom-0 left-0 right-0
  h-16
  bg-background border-t
  flex items-center justify-around
  z-40
  safe-area-inset-bottom // iOS safe area
">
  <NavItem icon={Home} label="Home" />
  <NavItem icon={Briefcase} label="Projects" />
  <NavItem icon={MessageSquare} label="Chat" />
  <NavItem icon={Settings} label="Settings" />
</nav>
```

#### Touch Gestures
```typescript
// Swipe to delete, pull to refresh, etc.
import { useSwipeable } from 'react-swipeable';

const handlers = useSwipeable({
  onSwipedLeft: () => archiveTask(task.id),
  onSwipedRight: () => completeTask(task.id),
  preventScrollOnSwipe: true,
  trackMouse: false, // Only touch
});

<div {...handlers} className="task-item">
  {task.title}
</div>
```

#### Progressive Web App (PWA)
```typescript
// manifest.json
{
  "name": "Recipe Labs Hub",
  "short_name": "Recipe Labs",
  "description": "Enterprise AI-powered collaboration platform",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "orientation": "portrait-primary",
  "categories": ["productivity", "business"]
}

// Service Worker for offline support
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
```

### 5.4 Performance Optimizations for Mobile

```typescript
// 1. Image Optimization
<img
  src={image.url}
  srcSet={`
    ${image.url}?w=400 400w,
    ${image.url}?w=800 800w,
    ${image.url}?w=1200 1200w
  `}
  sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 50vw,
    33vw
  "
  loading="lazy"
  decoding="async"
/>

// 2. Code Splitting by Route
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));

<Suspense fallback={<PageLoader />}>
  <Routes>
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/chat" element={<ChatPage />} />
  </Routes>
</Suspense>

// 3. Virtual Scrolling for Large Lists
import { useVirtualizer } from '@tanstack/react-virtual';

const parentRef = useRef<HTMLDivElement>(null);
const virtualizer = useVirtualizer({
  count: tasks.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 80,
  overscan: 5,
});

// 4. Debounced Search
const debouncedSearch = useDebouncedCallback(
  (query: string) => {
    searchProjects(query);
  },
  300 // 300ms delay
);
```

---

## 6. Google Gemini AI Integration Strategy

### 6.1 Gemini API Capabilities

#### Supported Models
```typescript
export const GEMINI_MODELS = {
  // Text & Code
  'gemini-2.0-flash-exp': {
    capabilities: ['text', 'code', 'reasoning'],
    contextWindow: 1000000, // 1M tokens
    outputTokens: 8192,
    speed: 'ultra-fast',
    cost: '$', // Low
  },

  // Multi-modal (Current recommended)
  'gemini-1.5-pro': {
    capabilities: ['text', 'image', 'video', 'audio', 'code'],
    contextWindow: 2000000, // 2M tokens
    outputTokens: 8192,
    speed: 'fast',
    cost: '$$', // Medium
  },

  // Vision specialist
  'gemini-pro-vision': {
    capabilities: ['text', 'image', 'video'],
    contextWindow: 16384,
    outputTokens: 2048,
    speed: 'fast',
    cost: '$$',
  },
} as const;
```

#### Multi-Modal Capabilities

**1. Image Analysis**
```typescript
// Supported formats: JPEG, PNG, WebP, HEIC, HEIF
// Max size: 20MB per image
// Max images per request: 16

const analyzeImage = async (imageFile: File, prompt: string) => {
  const imageData = await fileToGenerativePart(imageFile);

  const result = await gemini.generateContent({
    contents: [{
      role: 'user',
      parts: [
        { text: prompt },
        { inlineData: imageData }
      ]
    }],
    generationConfig: {
      temperature: 0.4,
      topK: 32,
      topP: 1,
      maxOutputTokens: 4096,
    },
  });

  return result.response.text();
};

// Use cases:
// - UI mockup analysis & code generation
// - Logo design feedback
// - Screenshot debugging
// - Product photo analysis
// - Document extraction (OCR)
```

**2. Video Understanding**
```typescript
// Supported formats: MP4, MOV, AVI, FLV, MKV, WebM
// Max size: 2GB
// Max duration: 60 minutes
// Processing: Automatic frame sampling

const analyzeVideo = async (videoFile: File, questions: string[]) => {
  // Upload to Cloud Storage first
  const videoUrl = await uploadToCloudStorage(videoFile);

  const result = await gemini.generateContent({
    contents: [{
      role: 'user',
      parts: [
        { fileData: { fileUri: videoUrl, mimeType: 'video/mp4' } },
        { text: questions.join('\n') }
      ]
    }]
  });

  return result.response.text();
};

// Use cases:
// - Meeting recording summaries
// - Video tutorial analysis
// - User testing session insights
// - Product demo feedback
// - Compliance review
```

**3. Document Processing**
```typescript
// Supported formats: PDF, DOCX, TXT, MD, HTML, CSV
// Max size: 50MB
// Features: Text extraction, summarization, Q&A

const processDocument = async (docFile: File, task: string) => {
  const docData = await fileToGenerativePart(docFile);

  const result = await gemini.generateContent({
    contents: [{
      role: 'user',
      parts: [
        { text: `Task: ${task}` },
        { inlineData: docData }
      ]
    }],
    generationConfig: {
      temperature: 0.2, // Lower for factual tasks
    },
  });

  return result.response.text();
};

// Use cases:
// - Contract analysis
// - Resume screening
// - Documentation generation
// - Report summarization
// - Knowledge base creation
```

**4. Code Understanding & Generation**
```typescript
const reviewCode = async (code: string, language: string) => {
  const prompt = `
You are a senior software engineer. Review this ${language} code:

\`\`\`${language}
${code}
\`\`\`

Provide:
1. Code quality assessment (1-10)
2. Security vulnerabilities
3. Performance issues
4. Best practice violations
5. Refactoring suggestions
6. Test coverage recommendations

Format as JSON.
  `;

  const result = await gemini.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      responseMimeType: 'application/json',
    },
  });

  return JSON.parse(result.response.text());
};

// Use cases:
// - Automated code review
// - Security scanning
// - Documentation generation
// - Test creation
// - Bug detection
```

### 6.2 Implementation Architecture

```typescript
// src/lib/ai/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiService {
  private client: GoogleGenerativeAI;
  private models: Map<string, any>;

  constructor(apiKey: string) {
    this.client = new GoogleGenerativeAI(apiKey);
    this.models = new Map();
  }

  getModel(modelName: string) {
    if (!this.models.has(modelName)) {
      this.models.set(modelName, this.client.getGenerativeModel({
        model: modelName,
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
      }));
    }
    return this.models.get(modelName);
  }

  async chat(messages: Message[], options?: ChatOptions) {
    const model = this.getModel(options?.model || 'gemini-1.5-pro');

    const chat = model.startChat({
      history: messages.slice(0, -1).map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }],
      })),
      generationConfig: {
        temperature: options?.temperature ?? 0.7,
        maxOutputTokens: options?.maxTokens ?? 8192,
      },
    });

    const lastMessage = messages[messages.length - 1];
    const result = await chat.sendMessageStream(lastMessage.content);

    return result.stream;
  }

  async analyzeImage(imageFile: File, prompt: string) {
    const model = this.getModel('gemini-pro-vision');
    const imageData = await this.fileToGenerativePart(imageFile);

    const result = await model.generateContent([prompt, imageData]);
    return result.response.text();
  }

  async analyzeVideo(videoUrl: string, questions: string[]) {
    const model = this.getModel('gemini-1.5-pro');

    const result = await model.generateContent([
      { fileData: { fileUri: videoUrl, mimeType: 'video/mp4' } },
      { text: questions.join('\n\n') },
    ]);

    return result.response.text();
  }

  private async fileToGenerativePart(file: File) {
    const base64 = await this.fileToBase64(file);
    return {
      inlineData: {
        data: base64,
        mimeType: file.type,
      },
    };
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}

export const geminiService = new GeminiService(
  import.meta.env.VITE_GEMINI_API_KEY
);
```

### 6.3 Context Management Strategy

```typescript
// Intelligent context window management
class ContextManager {
  private maxTokens: number;
  private reservedTokens: number;

  constructor(modelName: string) {
    this.maxTokens = GEMINI_MODELS[modelName].contextWindow;
    this.reservedTokens = 2000; // Reserve for system prompts
  }

  async optimizeContext(messages: Message[], additionalContext?: string) {
    let totalTokens = await this.estimateTokens(additionalContext || '');
    let optimizedMessages: Message[] = [];

    // Always include the latest message
    const latestMessage = messages[messages.length - 1];
    optimizedMessages.push(latestMessage);
    totalTokens += await this.estimateTokens(latestMessage.content);

    // Add messages from newest to oldest until limit
    for (let i = messages.length - 2; i >= 0; i--) {
      const messageTokens = await this.estimateTokens(messages[i].content);

      if (totalTokens + messageTokens > this.maxTokens - this.reservedTokens) {
        break;
      }

      optimizedMessages.unshift(messages[i]);
      totalTokens += messageTokens;
    }

    return {
      messages: optimizedMessages,
      totalTokens,
      truncated: optimizedMessages.length < messages.length,
    };
  }

  private async estimateTokens(text: string): Promise<number> {
    // Rough estimation: 1 token ≈ 4 characters
    return Math.ceil(text.length / 4);
  }

  async summarizeOldMessages(messages: Message[]): Promise<string> {
    // Summarize older messages to save context
    const gemini = geminiService.getModel('gemini-2.0-flash-exp');

    const prompt = `
Summarize the following conversation, preserving key decisions,
action items, and context:

${messages.map(m => `${m.role}: ${m.content}`).join('\n\n')}

Provide a concise summary that can be used as context for future messages.
    `;

    const result = await gemini.generateContent(prompt);
    return result.response.text();
  }
}
```

### 6.4 Prompt Engineering Best Practices

```typescript
export const PROMPT_TEMPLATES = {
  codeReview: (code: string, language: string) => `
You are an expert ${language} developer. Review this code:

\`\`\`${language}
${code}
\`\`\`

Analyze:
1. Code quality & readability
2. Security vulnerabilities (OWASP Top 10)
3. Performance bottlenecks
4. Best practices compliance
5. Test coverage gaps

Provide actionable recommendations with code examples.
  `,

  projectPlanning: (description: string) => `
You are a product manager. Given this project:

${description}

Create:
1. Feature breakdown (user stories)
2. Technical requirements
3. Risk analysis
4. Timeline estimate (realistic)
5. Resource requirements
6. Success metrics

Format as structured JSON.
  `,

  meetingSummary: (transcript: string) => `
Summarize this meeting transcript:

${transcript}

Extract:
- Key decisions made
- Action items (with owners if mentioned)
- Open questions
- Next steps
- Sentiment analysis

Be concise and actionable.
  `,
};

// Dynamic prompt building
class PromptBuilder {
  private parts: string[] = [];

  addSystemContext(context: string) {
    this.parts.push(`System Context: ${context}`);
    return this;
  }

  addUserInput(input: string) {
    this.parts.push(`User Request: ${input}`);
    return this;
  }

  addExamples(examples: Array<{ input: string; output: string }>) {
    this.parts.push('Examples:');
    examples.forEach((ex, i) => {
      this.parts.push(`Example ${i + 1}:`);
      this.parts.push(`Input: ${ex.input}`);
      this.parts.push(`Output: ${ex.output}`);
    });
    return this;
  }

  addConstraints(constraints: string[]) {
    this.parts.push('Constraints:');
    constraints.forEach((c, i) => {
      this.parts.push(`${i + 1}. ${c}`);
    });
    return this;
  }

  build() {
    return this.parts.join('\n\n');
  }
}
```

### 6.5 Error Handling & Fallbacks

```typescript
class GeminiErrorHandler {
  async withRetry<T>(
    operation: () => Promise<T>,
    maxRetries = 3,
    backoff = 1000
  ): Promise<T> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await operation();
      } catch (error) {
        if (i === maxRetries - 1) throw error;

        // Exponential backoff
        await new Promise(resolve =>
          setTimeout(resolve, backoff * Math.pow(2, i))
        );
      }
    }
    throw new Error('Max retries reached');
  }

  handleGeminiError(error: any): string {
    // Rate limiting
    if (error.status === 429) {
      return 'API rate limit reached. Please try again in a moment.';
    }

    // Invalid API key
    if (error.status === 401) {
      return 'Authentication failed. Please check your API key.';
    }

    // Content filtering
    if (error.message?.includes('SAFETY')) {
      return 'Content was blocked by safety filters. Please rephrase.';
    }

    // Token limit exceeded
    if (error.message?.includes('token')) {
      return 'Message too long. Please break it into smaller parts.';
    }

    // Generic error
    return 'An error occurred. Please try again.';
  }

  async fallbackToCache(cacheKey: string): Promise<string | null> {
    // Check if we have a cached similar response
    const cached = await redis.get(cacheKey);
    return cached;
  }
}
```

---

## 7. Security Considerations

### 7.1 Authentication & Authorization

```typescript
// JWT Configuration
export const JWT_CONFIG = {
  accessTokenExpiry: '15m',
  refreshTokenExpiry: '7d',
  algorithm: 'RS256', // Asymmetric for better security
  issuer: 'recipe-labs-hub',
  audience: 'recipe-labs-users',
};

// RBAC Permissions
export const PERMISSIONS = {
  ADMIN: [
    'users:read', 'users:write', 'users:delete',
    'projects:read', 'projects:write', 'projects:delete',
    'org:settings', 'billing:manage', 'audit:view',
  ],
  MANAGER: [
    'users:read',
    'projects:read', 'projects:write',
    'tasks:read', 'tasks:write', 'tasks:delete',
  ],
  MEMBER: [
    'projects:read',
    'tasks:read', 'tasks:write',
  ],
  GUEST: [
    'projects:read',
    'tasks:read',
  ],
};

// Middleware
const requirePermission = (permission: string) => {
  return async (req, res, next) => {
    const user = req.user;
    const userPermissions = PERMISSIONS[user.role] || [];

    if (!userPermissions.includes(permission)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    next();
  };
};
```

### 7.2 Data Protection

```typescript
// Encryption at rest
import crypto from 'crypto';

class EncryptionService {
  private algorithm = 'aes-256-gcm';
  private key: Buffer;

  constructor(secret: string) {
    this.key = crypto.scryptSync(secret, 'salt', 32);
  }

  encrypt(text: string): { encrypted: string; iv: string; tag: string } {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);

    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const tag = cipher.getAuthTag();

    return {
      encrypted,
      iv: iv.toString('hex'),
      tag: tag.toString('hex'),
    };
  }

  decrypt(encrypted: string, iv: string, tag: string): string {
    const decipher = crypto.createDecipheriv(
      this.algorithm,
      this.key,
      Buffer.from(iv, 'hex')
    );

    decipher.setAuthTag(Buffer.from(tag, 'hex'));

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  }
}

// Sensitive fields in database
const ENCRYPTED_FIELDS = ['ssn', 'apiKeys', 'bankAccount'];
```

### 7.3 API Security

```typescript
// Rate Limiting
import { RateLimiterRedis } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'rl',
  points: 100, // Number of requests
  duration: 60, // Per 60 seconds
  blockDuration: 60, // Block for 60 seconds if exceeded
});

app.use(async (req, res, next) => {
  try {
    await rateLimiter.consume(req.ip);
    next();
  } catch {
    res.status(429).json({ error: 'Too many requests' });
  }
});

// Input Validation
import { z } from 'zod';

const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  status: z.enum(['active', 'archived', 'completed']),
  dueDate: z.string().datetime().optional(),
  assignees: z.array(z.string().uuid()).max(50),
});

app.post('/api/projects', async (req, res) => {
  try {
    const validated = createProjectSchema.parse(req.body);
    // ... create project
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    throw error;
  }
});

// SQL Injection Prevention (Prisma)
// Prisma automatically parameterizes queries
const project = await prisma.project.findUnique({
  where: { id: projectId }, // Safe from SQL injection
});

// XSS Prevention
import DOMPurify from 'isomorphic-dompurify';

const sanitizeInput = (html: string) => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
    ALLOWED_ATTR: ['href', 'target'],
  });
};
```

### 7.4 Compliance & Auditing

```typescript
// Audit Logging
interface AuditLog {
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  changes?: any;
  ip: string;
  userAgent: string;
  timestamp: Date;
}

const logAudit = async (log: AuditLog) => {
  await prisma.auditLog.create({
    data: {
      ...log,
      // Immutable - never update/delete
    },
  });

  // Also send to separate logging system
  await sendToLogStream(log);
};

// GDPR Compliance
const exportUserData = async (userId: string) => {
  // Collect all user data across tables
  const userData = {
    profile: await prisma.user.findUnique({ where: { id: userId } }),
    projects: await prisma.project.findMany({ where: { userId } }),
    tasks: await prisma.task.findMany({ where: { assigneeId: userId } }),
    comments: await prisma.comment.findMany({ where: { userId } }),
    // ... all related data
  };

  return userData;
};

const deleteUserData = async (userId: string) => {
  // Anonymize or delete based on retention policies
  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        email: 'deleted@example.com',
        name: 'Deleted User',
        deletedAt: new Date(),
      },
    }),
    // Cascade or anonymize related data
  ]);
};
```

### 7.5 Gemini API Security

```typescript
// API Key Management
// NEVER expose API keys in frontend
// Use backend proxy for all Gemini calls

// Frontend → Backend → Gemini
// src/api/ai.ts (Backend)
app.post('/api/ai/chat', authenticate, async (req, res) => {
  const { messages } = req.body;
  const userId = req.user.id;

  // Check user quota
  const usage = await checkAIUsage(userId);
  if (usage.exceeded) {
    return res.status(429).json({ error: 'AI quota exceeded' });
  }

  // Content filtering (before sending to Gemini)
  const filtered = await moderateContent(messages);
  if (filtered.flagged) {
    await logModeration(userId, filtered.reason);
    return res.status(400).json({ error: 'Content policy violation' });
  }

  // Call Gemini with server-side API key
  const result = await geminiService.chat(messages, {
    userId, // For tracking
  });

  // Log usage for billing
  await logAIUsage(userId, result.tokensUsed);

  res.json(result);
});

// Content Moderation
const moderateContent = async (messages: Message[]) => {
  // Use Perspective API or similar
  const text = messages.map(m => m.content).join(' ');

  const scores = await perspectiveAPI.analyze(text);

  return {
    flagged: scores.TOXICITY > 0.7 || scores.THREAT > 0.7,
    reason: 'Content flagged for toxicity/threats',
    scores,
  };
};

// Usage Tracking & Quotas
interface AIUsageQuota {
  plan: 'free' | 'pro' | 'enterprise';
  limits: {
    messagesPerDay: number;
    tokensPerMonth: number;
    fileUploadsPerDay: number;
  };
  current: {
    messagesToday: number;
    tokensThisMonth: number;
    fileUploadsToday: number;
  };
}

const QUOTAS = {
  free: {
    messagesPerDay: 50,
    tokensPerMonth: 100000,
    fileUploadsPerDay: 10,
  },
  pro: {
    messagesPerDay: 500,
    tokensPerMonth: 1000000,
    fileUploadsPerDay: 100,
  },
  enterprise: {
    messagesPerDay: Infinity,
    tokensPerMonth: Infinity,
    fileUploadsPerDay: Infinity,
  },
};
```

---

## 8. Performance & Scalability

### 8.1 Performance Targets

```
┌────────────────────────────────────────────────────────────┐
│                    PERFORMANCE METRICS                     │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  First Contentful Paint (FCP):         < 1.0s             │
│  Largest Contentful Paint (LCP):       < 2.5s             │
│  Time to Interactive (TTI):            < 3.0s             │
│  Cumulative Layout Shift (CLS):        < 0.1              │
│  First Input Delay (FID):              < 100ms            │
│                                                            │
│  API Response Time (p95):              < 200ms            │
│  Database Query Time (p95):            < 50ms             │
│  WebSocket Latency:                    < 100ms            │
│                                                            │
│  Bundle Size (Initial):                < 200KB (gzipped)  │
│  Bundle Size (Total):                  < 1MB (gzipped)    │
│                                                            │
│  Lighthouse Score (Mobile):            > 90               │
│  Lighthouse Score (Desktop):           > 95               │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### 8.2 Caching Strategy

```typescript
// Multi-layer caching
┌──────────────────┐
│  Browser Cache   │  (Service Worker, HTTP Cache)
└────────┬─────────┘
         │
┌────────▼─────────┐
│   CDN Cache      │  (Cloudflare, 1 hour TTL)
└────────┬─────────┘
         │
┌────────▼─────────┐
│  Redis Cache     │  (Application cache, 5-15 min TTL)
└────────┬─────────┘
         │
┌────────▼─────────┐
│   Database       │  (Source of truth)
└──────────────────┘

// Implementation
const cacheService = {
  async get<T>(key: string): Promise<T | null> {
    // L1: Memory cache
    if (memCache.has(key)) {
      return memCache.get(key);
    }

    // L2: Redis cache
    const cached = await redis.get(key);
    if (cached) {
      const parsed = JSON.parse(cached);
      memCache.set(key, parsed, 60); // 1 min in memory
      return parsed;
    }

    return null;
  },

  async set<T>(key: string, value: T, ttl = 300): Promise<void> {
    memCache.set(key, value, 60);
    await redis.setex(key, ttl, JSON.stringify(value));
  },

  async invalidate(pattern: string): Promise<void> {
    memCache.clear();
    const keys = await redis.keys(pattern);
    if (keys.length) {
      await redis.del(...keys);
    }
  },
};

// Cache invalidation strategy
const invalidateProjectCache = async (projectId: string) => {
  await cacheService.invalidate(`project:${projectId}:*`);
  await cacheService.invalidate(`projects:list:*`);

  // Notify other servers via Redis Pub/Sub
  await redis.publish('cache:invalidate', JSON.stringify({
    pattern: `project:${projectId}:*`,
  }));
};
```

### 8.3 Database Optimization

```typescript
// Prisma schema optimizations
model Project {
  id          String   @id @default(uuid())
  name        String
  description String?  @db.Text
  status      String   @db.VarChar(20)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Indexes for common queries
  @@index([status, createdAt])
  @@index([createdAt(sort: Desc)])
  @@index([name], type: Hash) // PostgreSQL hash index
}

// Connection pooling
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  log: ['query', 'error', 'warn'],
});

// Database connection pool config (in DATABASE_URL)
// postgresql://user:pass@host:5432/db?
//   connection_limit=20
//   pool_timeout=10
//   connect_timeout=5

// Query optimization
// ❌ Bad: N+1 queries
const projects = await prisma.project.findMany();
for (const project of projects) {
  const tasks = await prisma.task.findMany({
    where: { projectId: project.id },
  });
}

// ✅ Good: Single query with join
const projects = await prisma.project.findMany({
  include: {
    tasks: {
      where: { status: 'active' },
      take: 10,
    },
    _count: {
      select: { tasks: true },
    },
  },
});

// Pagination with cursor
const tasks = await prisma.task.findMany({
  take: 20,
  skip: 1, // Skip the cursor
  cursor: {
    id: lastTaskId,
  },
  orderBy: {
    createdAt: 'desc',
  },
});
```

### 8.4 Scaling Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    HORIZONTAL SCALING                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Load Balancer (Cloud Load Balancing)                      │
│         │                                                   │
│         ├─── App Server 1 (Auto-scaling: 2-20 instances)   │
│         ├─── App Server 2                                  │
│         └─── App Server N                                  │
│                  │                                          │
│                  ├─── Shared Redis Cluster (3 nodes)       │
│                  │                                          │
│                  ├─── PostgreSQL Primary + Read Replicas   │
│                  │    (1 Primary, 2-5 Read Replicas)       │
│                  │                                          │
│                  └─── Elasticsearch Cluster (3 nodes)      │
│                                                             │
│  Background Workers (Separate deployment)                  │
│         ├─── Job Queue Processor (2-10 instances)          │
│         ├─── Email Worker (2 instances)                    │
│         └─── AI Processing Worker (2-5 instances)          │
│                                                             │
└─────────────────────────────────────────────────────────────┘

// Auto-scaling triggers
{
  "minInstances": 2,
  "maxInstances": 20,
  "targetCPUUtilization": 70,
  "targetMemoryUtilization": 80,
  "cooldownPeriod": 120, // seconds
  "scaleUpThreshold": 0.8,
  "scaleDownThreshold": 0.3
}
```

---

## 9. Development Workflow

### 9.1 Environment Setup

```bash
# Project structure
recipe-labs-hub/
├── .env.local
├── .env.development
├── .env.production
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── lib/
│   └── ...
└── server/
    ├── src/
    │   ├── routes/
    │   ├── services/
    │   ├── middleware/
    │   └── ...
    └── package.json
```

```bash
# Installation
npm install

# Development
npm run dev          # Start frontend (Vite)
npm run dev:server   # Start backend (Nodemon)
npm run dev:all      # Start both concurrently

# Database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio

# Testing
npm run test         # Unit tests
npm run test:e2e     # E2E tests
npm run test:coverage # Coverage report

# Build
npm run build        # Production build
npm run preview      # Preview production build

# Deployment
npm run deploy:staging
npm run deploy:production
```

### 9.2 Git Workflow

```
main (production)
  │
  ├── develop (staging)
  │     │
  │     ├── feature/ai-chat
  │     ├── feature/kanban-board
  │     ├── bugfix/login-error
  │     └── hotfix/critical-bug
  │
  └── release/v1.0.0
```

### 9.3 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run test
      - run: npm run test:e2e

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v3
        with:
          name: dist
          path: dist/

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    steps:
      - uses: google-github-actions/deploy-cloudrun@v1
        with:
          service: recipe-labs-staging
          region: us-central1
          image: gcr.io/${{ secrets.GCP_PROJECT }}/app:${{ github.sha }}

  deploy-production:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: google-github-actions/deploy-cloudrun@v1
        with:
          service: recipe-labs-production
          region: us-central1
          image: gcr.io/${{ secrets.GCP_PROJECT }}/app:${{ github.sha }}
```

---

## 10. Monitoring & Observability

```typescript
// Metrics to track
const METRICS = {
  // Business Metrics
  'users.active.daily': 'gauge',
  'users.active.monthly': 'gauge',
  'projects.created': 'counter',
  'tasks.completed': 'counter',
  'ai.messages.sent': 'counter',

  // Performance Metrics
  'api.response.time': 'histogram',
  'db.query.time': 'histogram',
  'gemini.response.time': 'histogram',

  // Error Metrics
  'errors.total': 'counter',
  'errors.rate': 'gauge',
  'errors.by.type': 'counter',

  // Resource Metrics
  'memory.usage': 'gauge',
  'cpu.usage': 'gauge',
  'connections.active': 'gauge',
};

// Alerting rules
const ALERTS = {
  'High Error Rate': {
    condition: 'errors.rate > 0.05', // 5% error rate
    severity: 'critical',
    notify: ['slack', 'pagerduty'],
  },
  'Slow API Response': {
    condition: 'api.response.time.p95 > 500', // 500ms
    severity: 'warning',
    notify: ['slack'],
  },
  'High Memory Usage': {
    condition: 'memory.usage > 0.85', // 85%
    severity: 'warning',
    notify: ['slack'],
  },
};
```

---

## 11. Success Metrics & KPIs

### Phase 1 (MVP - Month 1-2)
- ✅ User authentication working
- ✅ Basic project/task management functional
- ✅ Gemini chat operational with text + images
- ✅ 10+ beta users actively testing
- ✅ <3s page load time
- ✅ Zero critical security vulnerabilities

### Phase 2 (Beta - Month 3-4)
- ✅ 100+ active users
- ✅ 90+ Lighthouse score
- ✅ Real-time collaboration features live
- ✅ Video analysis working
- ✅ 95% uptime SLA
- ✅ <200ms API response time (p95)

### Phase 3 (Launch - Month 5-6)
- ✅ 1,000+ active users
- ✅ $10K+ MRR
- ✅ Full analytics dashboard
- ✅ 99.9% uptime
- ✅ SOC2 compliance in progress
- ✅ Mobile app in development

---

## 12. Conclusion

This architecture document provides a comprehensive blueprint for building Recipe Labs Hub as an enterprise-grade platform. The combination of modern React architecture, Google Gemini's multi-modal AI capabilities, and robust infrastructure creates a foundation for:

1. **Exceptional User Experience**: Fast, responsive, and intuitive across all devices
2. **Intelligent Automation**: AI that truly understands and assists users
3. **Enterprise Reliability**: 99.9% uptime, bank-level security, compliance-ready
4. **Infinite Scalability**: Architecture that grows from 10 to 10,000,000 users
5. **Developer Velocity**: Modern tooling and patterns for rapid iteration

**Estimated Development Timeline**: 16 weeks (4 months)
**Estimated Team Size**: 3-5 engineers
**Estimated Total Cost**: $80,000 - $120,000
**Estimated Market Value**: $100,000 - $250,000

**Next Steps**:
1. Provision infrastructure (GCP, databases, services)
2. Set up development environment and CI/CD
3. Implement authentication and core data models
4. Build Tier 1 features (MVP)
5. Integrate Gemini AI
6. Beta testing and iteration
7. Launch

---

**Document Version**: 1.0.0
**Last Updated**: December 23, 2025
**Author**: Agent 1 - Research & Architecture Specialist
**Status**: READY FOR IMPLEMENTATION
