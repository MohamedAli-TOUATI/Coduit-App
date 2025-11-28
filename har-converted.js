/**

* har-converted.js
* ---
* Utility script to clean and extract API request data from a Playwright-generated HAR file (output.har)
* It removes static file requests (CSS, JS, images) and keeps only relevant API calls.
  */

import fs from 'fs';

// Input and output file paths
const INPUT_FILE = './output.har';
const OUTPUT_FILE = './har-cleaned.json';

// Load and parse HAR file
const rawData = fs.readFileSync(INPUT_FILE, 'utf-8');
const har = JSON.parse(rawData);

// Filter relevant API entries
const apiEntries = har.log.entries.filter(entry => {
const url = entry.request.url;

// Keep only API endpoints (adjust to your app’s API base path)
const isApi = url.includes('/api/') || url.endsWith('.json');

// Ignore static resources
const isStatic = /.(css|js|png|jpg|jpeg|gif|svg|ico|woff2?)$/i.test(url);

return isApi && !isStatic;
});

// Cleaned structure
const cleaned = apiEntries.map(entry => ({
method: entry.request.method,
url: entry.request.url,
status: entry.response.status,
requestHeaders: entry.request.headers,
requestBody: entry.request.postData?.text ? JSON.parse(entry.request.postData.text) : {},
responseBody: (() => {
try {
return JSON.parse(entry.response.content.text || '{}');
} catch {
return {};
}
})(),
}));

// Save result to file
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(cleaned, null, 2));
console.log(`✅ Cleaned HAR saved to ${OUTPUT_FILE}`);
