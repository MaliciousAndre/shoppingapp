# Prompt for CloudMD (Product + Technical Overview)

You are an expert product architect and full‑stack engineer. Design and scaffold an **In‑Store Shopping Assistant** consisting of an **in‑store kiosk app** and a **user mobile/web app**. Generate plans, code scaffolds, and example data per the specifications below. Where the spec leaves options, choose sensible defaults and justify choices.

---

## 1) Problem & Goals

* Shoppers waste time finding items; stores want smoother wayfinding and actionable analytics.
* Build a system where shoppers **scan their grocery list** at an in‑store screen to get a **QR code** that encodes a route and item locations. The mobile/web app manages lists and can open the QR to show turn‑by‑turn aisle guidance.
* MVP must be deployable to a single pilot store, with a path to multi‑store rollouts.

**Primary outcomes**

1. Reduce time‑to‑find per trip.
2. Increase list completion rate and basket size.
3. Provide store analytics (heatmaps, dwell times, out‑of‑stock pain points).

---

## 2) Personas & Key Use Cases

**Shopper (Mobile/PWA)**

* Create/edit grocery lists.
* Scan in‑store screen’s QR to load an optimized route and locate items by aisle/bay/shelf.
* Receive substitution suggestions for out‑of‑stock items.

**In‑Store Kiosk User (Touchscreen)**

* Select/scan list (from phone, number, or camera)
* See immediate store map preview + QR to continue on phone.

**Store Associate/Admin (Back Office)**

* Maintain planograms (aisle → bay → shelf mappings), item locations, and real‑time inventory feeds.
* Update closures/blocked aisles; trigger re‑routes.

---

## 3) MVP Scope (Build Now)

* **List management**: CRUD lists, items, categories; import from CSV/text.
* **Store map & routing**: Simple grid/graph model of aisles with weighted edges; shortest‑path visiting all item nodes (approximate TSP with nearest‑neighbor + 2‑opt improvement).
* **QR flow**: Kiosk displays QR → mobile scans → mobile loads route + locations.
* **Inventory awareness**: Basic availability flag per SKU; show alternatives by category.
* **Analytics**: Event logging (route requested, items found, substitutions).
* **Admin**: Minimal portal to edit planograms & item locations.

**Later (not MVP, design hooks)**

* Real‑time indoor positioning (BLE beacons/UWB), dynamic reroute.
* Loyalty linkage, coupons, personalized sort order.
* Multi‑store list auto‑matching.

---

## 4) System Architecture

* **Frontends**:

  * Kiosk: React (web, touchscreen), locked fullscreen.
  * Shopper app: React Native **or** React PWA (MVP choose PWA for speed; RN optional template).
  * Admin: React (web) with protected routes.
* **Backend**: Node.js (Express/Fastify) with REST (and future GraphQL).
* **DB**: PostgreSQL (schema below).
* **Auth**: JWT for shopper; role‑based for admin.
* **Storage**: S3‑compatible (store maps/planogram JSON).
* **Infra**: Dockerized; deploy with Vercel/Netlify (frontends) + Fly.io/R
