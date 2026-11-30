# Aritra Portfolio

## Contact form email

The contact form sends first name, last name, email, subject, and message through Gmail SMTP. For local development, set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in the root `.env` file; `CONTACT_TO_EMAIL` defaults to Aritra's portfolio email. Create an App Password for the Gmail account (two-step verification must be enabled). Keep the app password server-side and never add it to frontend code. For deployment, configure these as server-side environment variables.

Run `npm run dev` for local development. Run `npm run build` followed by `npm start` to serve the production build and contact API.
