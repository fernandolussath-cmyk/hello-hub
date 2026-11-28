# SULEIMAN — Restaurant Website

Responsive presentation website for **SULEIMAN**, a restaurant in Cuito, Bié, Angola.

## Overview

The website is designed to provide a restaurant-focused digital presence, with information about the venue, menu suggestions, location and reservation contact workflow.

## Features documented

- Responsive layout with mobile-oriented navigation
- Restaurant presentation and menu sections
- Menu category filtering
- Reservation form with field validation
- Google Maps location link
- SEO and Open Graph metadata in Portuguese

## Reservation workflow and limitations

The reservation form does **not** currently store reservation data or confirm reservations automatically. When a WhatsApp number is configured, it prepares a message for the visitor to send to the restaurant.

## Configuration

Restaurant information is centralized in `src/config/restaurant.ts`.

Before deployment:

- Confirm the restaurant's address.
- Configure the official WhatsApp number in international format.
- Replace illustrative menu items with confirmed dishes, prices and availability.
- Replace illustrative photos with approved restaurant imagery.
- Confirm opening hours and official contact details.

## Technology stack

- React
- TypeScript
- TanStack Start / TanStack Router
- Tailwind CSS 4
- lucide-react

## Run locally

Prerequisites: Node.js and Bun (or npm, if supported by the project scripts).

```bash
git clone https://github.com/fernandolussath-cmyk/hello-hub.git
cd hello-hub
bun install
bun run dev
```

Build validation:

```bash
bun run build
```

## Roadmap

- [ ] Add screenshots and live demo
- [ ] Confirm production restaurant content
- [ ] Configure and test WhatsApp reservation handoff
- [ ] Review accessibility and mobile performance

---

A restaurant web experience built with a modern web stack.
