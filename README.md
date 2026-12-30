# Chukwu Clement — Next.js Portfolio

A responsive portfolio rebuild using Next.js App Router, React, Motion and next-themes.

## Start locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if you want to configure the contact endpoint.
4. Run `npm run dev` and open http://localhost:3000.

## Production check
Run `npm run build` before deploying.

## Deploy to Vercel
1. Push this project to a NEW GitHub repository.
2. In Vercel, choose Add New → Project and import the new repository.
3. Keep the detected Next.js framework and default build settings.
4. Add `NEXT_PUBLIC_CONTACT_API` if using a custom API URL.
5. Deploy.

The contact form currently preserves the endpoint used by the original portfolio:
`https://chukwu-clement-portfolio-api.onrender.com/api/contact`

## Assets and links
Project preview images and the profile image load from the existing public GitHub repository. The project data and external project links are maintained in `components/Portfolio.js`.

## Before going live
- Verify the OneDrive links for the Loan Portfolio workbook and Three-Statement Financial Model; the original website's public link metadata did not expose their full individual URLs.
- Replace the LinkedIn placeholder URL in `components/Portfolio.js` with your actual profile URL.
- Confirm the contact API's CORS configuration accepts the new Vercel domain.
- Replace the SQL project page and project source links with their dedicated repositories if you create separate repos.
