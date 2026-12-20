# Assentric

Assentric is an exam and skills platform for developers and companies. This repository holds the demo web app, starting with onboarding (sign up, sign in and exam onboarding). It is a front-end demo: nothing a visitor types is saved or sent anywhere.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Screens

| Route | Screen |
| --- | --- |
| `#/sign-up` | Create an account |
| `#/sign-in` | Welcome back |
| `#/exam?name=Ada&exam=React%20Basics` | Exam onboarding, as reached from an exam invite email |

## Stack

React, TypeScript and Vite with plain CSS. Design tokens live in `src/styles/tokens.css` and come from the Figma file.
