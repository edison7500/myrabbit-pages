# MyRabbit download page

[myrabbit.pages.dev](https://myrabbit.pages.dev/) is a standalone bilingual download site for [MyRabbit](https://github.com/edison7500/myrabbit). The app project and the site are maintained separately. Only `public/` is deployed. There is no build step.

## Local preview

With Node.js 24 and Wrangler installed, run this from the site directory and open the localhost address printed by Wrangler.

```sh
wrangler pages dev public --ip 127.0.0.1 --port 8788
```

Test English and Chinese, mobile and desktop widths, the screenshot carousel, enlarged gallery images, install guide, QR code and download links. The QR code should point to the release page so the user can review the APK before installing.

## Updating a release

- Check the latest **published** Android release on GitHub. Update versioned links, Android requirements, both APK sizes and file names, features and both translations in `public/index.html`.
- Compare each signed APK’s SHA-256 with its GitHub asset digest and checksum file. Check that both APKs use the existing certificate with `apksigner verify --print-certs <apk>`. Update the two file hashes, verify the certificate fingerprint and regenerate `public/release-qr.svg` with the release URL.
- Keep the platform labels accurate. The six Android demo screens use sample data from the app’s Fastlane listing. The empty connection form comes from the iOS development build. Update the carousel entries in `public/page.js` and gallery in `public/index.html` when replacing screenshots.
- To refresh the share image, open `share.html` locally in a 1200 × 630 CSS pixel desktop viewport at 1× scale and save a JPEG screenshot as `public/share.jpg`. Update canonical, Open Graph and X card URLs together if the public domain changes.

## Production

This project uses Cloudflare Pages Direct Upload. Git pushes do not deploy. After reviewing the local preview, use `wrangler login` if needed and run the following **only to publish**.

```sh
wrangler pages deploy public --project-name myrabbit --branch master
```

Verify the production page, share image and downloads after publishing. The site includes [Lucide icon notices](public/lucide-license.txt).
