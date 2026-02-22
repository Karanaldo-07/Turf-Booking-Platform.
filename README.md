# PlaySlot - Turf Booking SaaS Platform

PlaySlot is a full-stack turf booking platform built with **Next.js 14 + TypeScript + Tailwind + MongoDB**. It supports **User / Owner / Admin roles**, dynamic pricing, commission splits, Razorpay payments, notifications, and deployment-ready structure.

## Features

- JWT authentication with role-based access patterns.
- Google OAuth-ready environment configuration.
- Discover turfs by city/sport with dynamic day/night pricing.
- Booking pipeline with commission calculation and owner earnings split.
- Razorpay order creation + webhook signature verification.
- Email notification service (Nodemailer) and WhatsApp placeholder integration.
- Owner panel and admin panel starter modules for operations and analytics.
- Bonus demo seed data for instant local walkthrough.

## Tech Stack

- Frontend: Next.js 14, TypeScript, Tailwind CSS, modern landing UI.
- Backend: Next.js Route Handlers (API routes).
- Database: MongoDB with Mongoose models.
- Payments: Razorpay.
- Notifications: Nodemailer + WhatsApp abstraction.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment:
   ```bash
   cp .env.example .env.local
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Seed demo data:
   ```bash
   npm run seed
   ```

## Data Models

- Users
- Turfs
- Bookings
- Payments
- Reviews
- Subscriptions
- Notifications
- Coupons
- Earnings
- WithdrawalRequests

## Deployment Guide

### Vercel (Frontend + API routes)
- Push repository to GitHub.
- Import in Vercel.
- Add all `.env.example` variables.
- Build command: `npm run build`, output handled by Next.js.

### Render (Dedicated backend alternative)
- If splitting backend, deploy a Node server version of API handlers.
- Add MongoDB + Razorpay + mail env variables in Render dashboard.
- Configure webhook URL for Razorpay to `/api/payments/webhook` endpoint.

## Production Notes

- Add server-side rate limiting and audit logs.
- Add Cloudinary upload widget to owner turf management flow.
- Implement Google OAuth with NextAuth providers using included env keys.
- Integrate live map embeds with `GOOGLE_MAPS_API_KEY`.
- Expand modules for tournaments, memberships, leaderboard, and equipment rental.
