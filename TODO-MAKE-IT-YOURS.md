# Make This Booking App Yours

Work through the sections in order. Check off each item as you complete it.

## 1. Decide what your app is for

- [ ] Choose a name and identify who will use the app.
- [ ] Decide what kinds of rooms or spaces people can book and where they are located.
- [ ] Choose your currency, pricing model, and regional time zone.
- [ ] Set booking rules: opening hours, minimum/maximum booking length, advance notice, approval requirements, and cancellation policy.

## 2. Set up your own Appwrite project

- [ ] Create an Appwrite project, database, rooms table, bookings table, and storage bucket.
- [ ] Define the table columns and permissions to match the fields used by the app. Review `app/actions/createRoom.js`, `app/actions/bookRoom.js`, and `app/actions/getMyBookings.js`.
- [ ] Add any required indexes for the queries used by the app, including booking lookups by `user_id` and `room_id`.
- [ ] Add your local and production app domains as Appwrite platforms.
- [ ] Copy `.env.example` to `.env.local` and fill in your project-specific values. Do not commit `.env.local` or expose the Appwrite API key.
- [ ] Confirm the environment variable values match your project; see `README.md` for the required names and purposes.
- [ ] Confirm the Appwrite endpoint is correct for your Appwrite Cloud region or self-hosted instance.

## 3. Replace the starter identity and design

- [ ] Replace the Bookit name, logo, page title, and page description. Check `app/layout.jsx`, `components/Header.jsx`, and `assets/images/logo.svg`.
- [ ] Update the footer copyright and any remaining starter text in `components/Footer.jsx` and the page components.
- [ ] Customize colors, typography, and layout in `assets/styles/globals.css` and the Tailwind classes.
- [ ] Review the mobile navigation and test the design at phone, tablet, and desktop sizes.

## 4. Replace demo room content

- [ ] Replace the sample listings in `data/rooms.json` with your own room names, descriptions, addresses, capacity, amenities, availability, and prices.
- [ ] Replace `public/images/rooms/` with images you own or have permission to use.
- [ ] Check that new-room uploads, stored image URLs, and fallback images work with your Appwrite bucket.
- [ ] Check that displayed prices, measurements, address formats, and availability wording fit your region.

## 5. Confirm booking rules and handle errors

- [ ] Validate that check-out is after check-in and reject invalid or past booking times.
- [ ] Apply your opening hours, minimum/maximum duration, and time-zone rules.
- [ ] Verify `app/actions/checkRoomAvailability.js` rejects invalid dates and that availability errors stop booking.
- [ ] Consider concurrent booking attempts so two users cannot reserve the same slot at the same time.
- [ ] Review cancellation rules and ownership checks in `app/actions/cancelBooking.js`.
- [ ] Check how errors are displayed, including the bookings page (`app/bookings/page.jsx`) when fetching bookings fails.

## 6. Add the information users need

- [ ] Add your real support email, business name, and contact details.
- [ ] Add privacy and terms information appropriate for your users and location.
- [ ] Explain booking approval, cancellation, refunds, and payment handling. If you collect payments, choose and integrate a payment provider; the starter app does not implement payments.

## 7. Test and deploy

- [ ] Run the app locally and test registration, login, logout, room creation, image upload, booking, and cancellation.
- [ ] Test invalid inputs, unavailable time slots, missing images, and Appwrite/network errors.
- [ ] Run `npm run build` and resolve build errors.
- [ ] Deploy to your chosen host and configure production environment variables without publishing secrets.
- [ ] Test the live domain, Appwrite platform settings, secure login cookies, image loading, and a complete booking flow.
- [ ] Update `README.md` with the exact Appwrite setup, environment variables, and deployment instructions you ended up using.
