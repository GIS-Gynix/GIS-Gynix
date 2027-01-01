// Runs on each Vercel deploy. Adds canonical URLs, sitemap.xml and robots.txt
// for whatever domain the project is live on (vercel.app now, gisgynix.com later).
const fs = require('fs');
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!host) { console.log('No site URL available; skipping canonical and sitemap.'); process.exit(0); }
const origin = ('https://' + host.replace(/^https?:\/\//, '')).replace(/\/+$/, '');
const pages = ["index.html", "about/index.html", "book-us/index.html", "privacy-policy/index.html", "services/index.html", "spatial-lab/index.html", "zoning-intel/index.html", "zoning-data-api/index.html", "webgis-development/index.html"];
const urls = [];
for (const file of pages) {
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/<!-- seo:url (\S+) -->/, (_, path) => {
    const url = origin + path;
    urls.push(url);
    return '<link rel="canonical" href="' + url + '">\n  <meta property="og:url" content="' + url + '">\n  <meta property="og:image" content="' + origin + '/assets/og.png">';
  });
  fs.writeFileSync(file, html);
}
if (urls.length) {
  fs.writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => '  <url><loc>' + u + '</loc></url>').join('\n') + '\n</urlset>\n');
  fs.writeFileSync('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n');
}
console.log('SEO files written for ' + origin);
