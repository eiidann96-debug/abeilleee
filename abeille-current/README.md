# ABEILLE Group Order (prototype)

Routes: `/` public landing, `/cek-invoice` buyer lookup, `/invoice/[id]` invoice detail, `/admin/login` admin demo login, `/admin` admin dashboard.

Run locally: `npm install` then `npm run dev`.

Vercel: Framework Next.js; Install `npm install`; Build `npm run build`; Output Directory blank; Root `./`.

IMPORTANT: This is a front-end prototype using browser localStorage. Demo admin code is `246810`. Data is not shared between devices and the demo access gate is not production-grade security. Before real customer use, integrate Supabase/PostgreSQL, server-side admin authentication, buyer PIN verification with hashed PINs, and Row Level Security. Do not use real buyer/customer data in this prototype.
