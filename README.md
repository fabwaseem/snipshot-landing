# Snipshot website

Landing and download page for [Snipshot](https://github.com/fabwaseem/snipshot-v2), a fast desktop screenshot studio for Windows.

**Live:** https://snipshot-alpha.vercel.app

The download button sends visitors to the latest installer on [snipshot-releases](https://github.com/fabwaseem/snipshot-releases/releases/latest).

## Related repositories

- [snipshot-v2](https://github.com/fabwaseem/snipshot-v2): the current desktop app (Tauri 2 + React)
- [snipshot-releases](https://github.com/fabwaseem/snipshot-releases): signed installers and the auto-update feed
- [snipshot](https://github.com/fabwaseem/snipshot): the legacy v1 app (Wails), kept for history

## Tech stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript, Lucide icons, Space Grotesk.

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

No environment variables are required. Deploy to Vercel or any Node host.

## License

[MIT](LICENSE)

Built by [Waseem Anjum](https://fabwaseem.com)
