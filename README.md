This project demonstrates how to automatically convert existing Playwright UI tests into API tests using HAR files, AI processing, and custom instructions.
The practice application used is:
🔗 https://conduit.bondaracademy.com/
This site is stable, supports both UI & API testing, and is ideal for automation practice.

Step 1 — Generate a HAR File
Playwright can record all browser network activity in a HAR file.
- This HAR file represents everything that happened during your UI test:
✔ Requests
✔ Responses
✔ Payloads
✔ Status codes
- Add this configuration when creating a new browser context:
 recordHar: { path: 'output.har', mode: 'minimal' }

Step 2 — Filter the HAR File
the HAR file has all network activity (what we need and what we don't need).
To clean this, I create har-converted.js to delete everything what's not needed like headers, cookies and Keeps only API requests/responses.
- run this command : node har-converted.js
- har-cleaned.json will be generated in the root of the project

Step 3 — Create Instruction Files
- create copilot-instructions.md => explain how my custom API testing framework based on the playright is configured.
- create har-processing.instructions.md => how exactly to process HAR file 
- create generate-test-from-har.prompt => in this prompt file we just say : hey process provided hard file and create a single comprehensive API test 
so using those instructions will give enough context to AI to explain how to read this JSON and then with a bunch of examples.

Step 4 — Use Copilot Chat
add to the context : 
har-cleaned.json,  har-processing.instructions.md,  generate-test-from-har.prompt
- Then click run.
- And the Api test will be generated in the root of the project with the name : 
article-flow.spec.ts
