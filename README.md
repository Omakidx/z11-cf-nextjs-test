# Corner Café

A tiny Next.js site on Cloudflare Workers, used to test monitoring. It holds no real accounts or data.

Cloudflare builds and releases it on every push to `main`, at https://next.cf-test.z11.dev.

```bash
npm ci
npm test
npm run dev
```

This site is linked to a staging workspace, so its releases can be followed there.
