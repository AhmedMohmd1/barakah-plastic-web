// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver; Bing feeds
// DuckDuckGo, Yahoo, Ecosia and ChatGPT search) that the site's pages changed.
// Run by .github/workflows/indexnow.yml after each successful production deploy.
// Plain Node (18+), no dependencies: it reads the live sitemap, so it submits
// exactly the URLs that are deployed.
//
// The key is public by design: search engines check it against the key file
// served at KEY_LOCATION (public/<key>.txt). To rotate it, replace both.

const SITE_URL = "https://elbarakaplast.com";
const KEY = "22c67a8e9f499ce9c6da5f536c797529";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The deploy can report success a moment before the domain points at it, so
// wait until the key file is served before submitting.
async function waitForKeyFile() {
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      const res = await fetch(KEY_LOCATION, { cache: "no-store" });
      if (res.ok && (await res.text()).trim() === KEY) return;
      console.log(`Key file not live yet (HTTP ${res.status}), attempt ${attempt}`);
    } catch (err) {
      console.log(`Key file fetch failed (${err.message}), attempt ${attempt}`);
    }
    await sleep(15000);
  }
  throw new Error(`${KEY_LOCATION} is not serving the key`);
}

async function sitemapUrls() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`, { cache: "no-store" });
  if (!res.ok) throw new Error(`sitemap.xml returned HTTP ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) throw new Error("sitemap.xml has no <loc> entries");
  return urls;
}

await waitForKeyFile();
const urlList = await sitemapUrls();
const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});
const body = await res.text();
console.log(`IndexNow HTTP ${res.status} for ${urlList.length} URLs${body ? `: ${body}` : ""}`);
// 200 = accepted, 202 = accepted, key validation pending. Anything else is a failure.
if (res.status !== 200 && res.status !== 202) process.exit(1);
