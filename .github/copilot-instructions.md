# 🤖 Copilot Instructions for Playwright + TypeScript (API Testing Project)

## 🎯 Project Context

This project is focused on **API automation testing** using **Playwright with TypeScript**.
It follows a modular and scalable structure inspired by best practices for REST API validation, schema verification, and fluent request handling.

The main objectives are:

* Ensure API endpoints are functional, secure, and performant.
* Validate request/response payloads with schemas.
* Maintain high readability and reusability through helper utilities and fixtures.

---

## 🧩 Tech Stack

* **Language:** TypeScript
* **Framework:** Playwright
* **Test Runner:** Playwright Test
* **Assertion:** Playwright `expect`
* **Schema Validation:** AJV or Zod
* **Reporting:** Playwright HTML report + optional Allure
* **CI/CD:** GitHub Actions / Jenkins

---

## 🗂️ Project Structure

```
.
├── api-test.config.ts           # Environment configuration (baseURL, tokens, env setup)
│
├── helpers/
│   └── createToken.ts           # Authentication token creation and management
│
├── request-objects/             # JSON objects for API requests
│   └── users/
│       ├── createUserRequest.ts
│       ├── updateUserRequest.ts
│       └── deleteUserRequest.ts
│
├── response-schemas/            # JSON schemas for response validation
│   └── users/
│       ├── getUserSchema.ts
│       ├── updateUserSchema.ts
│       └── deleteUserSchema.ts
│
├── tests/                       # Playwright test files
│   ├── users.spec.ts
│   ├── articles.spec.ts
│   └── comments.spec.ts
│
├── utils/
│   ├── custom-expect.ts         # Custom Playwright matchers
│   ├── fixtures.ts              # Global fixtures (auth, baseURL, data)
│   ├── logger.ts                # API request/response logging utility
│   ├── request-handler.ts       # Fluent API request builder
│   ├── schema-validator.ts      # JSON schema validation logic
│   └── environment.ts           # Manage environment variables
│
├── playwright.config.ts         # Playwright configuration
├── package.json
└── README.md
```

---

## 🧠 Coding Style Guidelines

* Always use **async/await** for all requests.
* Follow **AAA pattern (Arrange / Act / Assert)**.
* Each API endpoint should have its **own request object** and **response schema**.
* Avoid hardcoding values; use fixtures or environment variables.
* All API requests go through `request-handler.ts` for consistency.
* All responses must be validated against schemas when available.

---

## 🧰 Example: Login API Test

```typescript
import { test, expect } from '@playwright/test';
import { requestHandler } from '../utils/request-handler';
import { loginSchema } from '../response-schemas/users/loginSchema';
import { validateSchema } from '../utils/schema-validator';

test.describe('User Login API', () => {
  test('should successfully authenticate user', async () => {
    const response = await requestHandler.post('/api/users/login', {
      user: { email: 'user@example.com', password: 'Password123' },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    validateSchema(loginSchema, body);
    expect(body.user).toHaveProperty('token');
  });
});
```

---

## 💡 Copilot Behavior Preferences

When assisting in this project, Copilot should:

* Generate **Playwright API tests** with TypeScript, not UI tests.
* Suggest **request/response schema** validation patterns.
* Recommend **fixtures and reusable request handlers**.
* Use environment variables (`process.env.BASE_URL`, `process.env.TOKEN`).
* Avoid UI `page` object usage (no locators).
* Follow the folder organization strictly as above.

---

## 🧱 Common Imports

```typescript
import { test, expect } from '@playwright/test';
import { requestHandler } from '../utils/request-handler';
import { validateSchema } from '../utils/schema-validator';
import { createToken } from '../helpers/createToken';
```

---

## ✅ Goal for Copilot

Help generate **clean, maintainable, and production-grade API test automation code** with:

* Fluent API requests,
* JSON schema validation,
* Token-based authentication,
* Comprehensive test coverage across endpoints.
