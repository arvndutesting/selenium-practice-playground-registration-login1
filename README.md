# Selenium Interaction Lab — Registration & Login Edition

## Run locally
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Install/use the Live Server extension.
4. Right-click `auth.html` and choose **Open with Live Server**.
5. Register with your name, email and a password of at least 8 characters.
6. After registration, all five practice zones and all 60 scenarios are unlocked. Use **Sign out** to return to the login page.

## What's included
- A redesigned registration and login landing page.
- Login and registration forms with basic validation.
- Password hashing in the browser for this local demonstration.
- Protected practice pages: unauthenticated visitors are redirected to registration/login.
- Sign-out control and signed-in user's name.
- Existing five practice pages, 60 scenarios and illustrations retained.

## Important: demo authentication only
This ZIP currently uses browser `localStorage`. It is suitable for previewing the user journey, not for real customer accounts or production security. Accounts are stored only in that browser and are not shared across devices. Before publishing publicly, connect Supabase Authentication and enable Row Level Security for any user data. Never collect real customer passwords using this demo-only authentication.
