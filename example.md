---
theme: ./
title: Q4 Platform Metrics
highlighter: shiki
drawings:
  persist: false
transition: fade
---

<div class="cover-slide">
<div>

# Q4 Platform Metrics

Internal review -- API performance, revenue, and system health

</div>
<div class="brand">Platform Engineering</div>
</div>

---

<div class="section-slide gradient">
<div class="chapter-pill">Overview</div>

# Quarterly Highlights

</div>

---

<div class="body-header">
<div class="chapter-pill">Overview</div>

# Quarterly Highlights

</div>

<div class="metric-row">
<div class="metric-card">
<div class="value">99.98%</div>
<div class="label">Uptime</div>
<div class="delta">0.03% vs Q3</div>
</div>
<div class="metric-card">
<div class="value">42ms</div>
<div class="label">P50 Latency</div>
<div class="delta">-8ms vs Q3</div>
</div>
<div class="metric-card">
<div class="value">3.2B</div>
<div class="label">API Calls</div>
<div class="delta">18% vs Q3</div>
</div>
</div>

<div class="two-col" style="margin-top: 1.5rem;">
<div>

## Key wins

- **Zero-downtime deploys** shipped to all regions
- P99 latency reduced from 320ms to 185ms
- New rate-limiting tier launched for enterprise

</div>
<div>

## Open items

- Connection pool exhaustion in `us-east-1` during peak
- Cache invalidation race condition under investigation
- Migrate remaining v2 endpoints to v3 by EOQ

</div>
</div>

---

<div class="section-slide purple">
<div class="chapter-pill">Revenue</div>

# API Revenue

</div>

---

<div class="body-header">
<div class="chapter-pill">Revenue</div>

# API Revenue

</div>

<div class="two-col">
<div>

## Revenue by tier

<div class="data-table">

| Tier | MRR | Growth |
|---|---|---|
| **Enterprise** | $4.2M | <span class="badge success">+22%</span> |
| **Growth** | $1.8M | <span class="badge success">+15%</span> |
| **Starter** | $680K | <span class="badge">+8%</span> |
| **Free** | -- | -- |

</div>

Total MRR: <span class="gradient-text" style="font-weight: 700; font-size: 1.1rem;">$6.68M</span>

</div>
<div>

## Top API products

```
Product           Revenue    % Total
────────────────────────────────────
Payments API      $3.1M      46.4%
Connect           $1.4M      21.0%
Billing           $1.2M      18.0%
Identity          $580K       8.7%
Terminal           $400K       5.9%
```

Enterprise accounts now represent **63%** of total revenue, up from 54% in Q3.

</div>
</div>

---

<div class="section-slide navy">
<div class="chapter-pill">Infrastructure</div>

# System Health

</div>

---

<div class="body-header">
<div class="chapter-pill">Infrastructure</div>

# System Health

</div>

<div class="two-col">
<div>

## Service status

<div class="data-table">

| Service | Status | P99 |
|---|---|---|
| **Payments API** | <span class="badge success">Healthy</span> | 142ms |
| **Connect** | <span class="badge success">Healthy</span> | 185ms |
| **Billing** | <span class="badge warning">Degraded</span> | 340ms |
| **Identity** | <span class="badge success">Healthy</span> | 98ms |
| **Webhooks** | <span class="badge success">Healthy</span> | 67ms |

</div>

</div>
<div>

## Architecture overview

```
  ┌──────────────────────────┐
  │   API Gateway            │
  │   Rate Limit + Auth      │
  └────────────┬─────────────┘
               │  gRPC
               ▼
  ┌──────────────────────────┐
  │   Service Mesh (Envoy)   │
  └──┬─────────┬─────────┬──┘
     │         │         │
     ▼         ▼         ▼
  Payments  Connect  Billing
     │         │         │
     └─────────┴─────────┘
               │
     ┌─────────┴─────────┐
     │  PostgreSQL + Redis │
     └────────────────────┘
```

</div>
</div>

---

<div class="section-slide dark">
<div class="chapter-pill">Roadmap</div>

# Q1 Priorities

</div>

---

<div class="body-header">
<div class="chapter-pill">Roadmap</div>

# Q1 Priorities

</div>

<div class="two-col">
<div>

## Platform investments

- **Edge computing rollout** -- deploy to 12 new PoPs, targeting sub-30ms P50 globally
- **Billing service rewrite** -- migrate from monolith to event-sourced microservice
- **Observability v2** -- unified tracing across all services with OpenTelemetry

### Target metrics

<div class="metric-row">
<div class="metric-card">
<div class="value">30ms</div>
<div class="label">P50 Target</div>
</div>
<div class="metric-card">
<div class="value">4.0B</div>
<div class="label">API Calls Target</div>
</div>
</div>

</div>
<div>

## Team updates

Headcount: **42 engineers** (up from 36 in Q3)

New hires by function:

| Function | Added | Total |
|---|---|---|
| **Backend** | 3 | 18 |
| **Infrastructure** | 2 | 12 |
| **Data** | 1 | 8 |
| **Frontend** | 0 | 4 |

Key hire: Staff Engineer for Billing rewrite starts Jan 15.

Links: [Q4 Postmortem](#) | [Architecture RFC](#) | [Hiring Plan](#)

</div>
</div>
