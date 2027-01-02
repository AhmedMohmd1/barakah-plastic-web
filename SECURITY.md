# Security Policy

Only the version running at https://elbarakaplast.com (the `main` branch) is supported.

To report a vulnerability, email info@elbarakaplast.com with the page or file, the steps to
reproduce it and what it lets someone do. Please don't open a public issue.

The site has no accounts and no database. Form submissions go through `api/lead.ts` to the owner's
internal order system; its address and token are server-only environment variables in Vercel and must
never appear in client code or in this repository.
