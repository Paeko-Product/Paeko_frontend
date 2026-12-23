# Paeko frontend progress

## Account and exchange UI

| Area | Delivered | Remaining dependency |
| --- | --- | --- |
| Navigation | Dedicated account routes, mobile menu, profile shortcut, help and 404 | None |
| Authentication | OTP return path, session retry, sign-out confirmation, cancellation and retry | Live integration check |
| Profile | Email, account date when available, device balance privacy, sign-out | Profile editing API |
| Trading | Calculator handoff, buy and sell estimates, USDT review and illustrative tracking | Quotes, orders, deposits and payouts |
| Account setup | Bank and identity form previews with collection disabled | Verification and bank services |
| Wallet | Visibility setting, activity search, direction filter, details and load more | Configure wallet and transaction routes when released |
| Notifications | Empty state | Notification service |
| Help and legal | Help, privacy summary and terms placeholder | Support contact and approved policies |

## Design rule

Keep Paeko surfaces borderless. Use spacing, tonal backgrounds and soft elevation. Preserve visible focus for keyboard users.

## Verification

GitHub Actions runs lint, a production build and Playwright desktop and mobile checks with mocked API responses. See the PR checks for results. No local builds, test runs, lint or preview servers. No backend changes or health endpoint integration.The first Actions run passed lint and build. Browser installation required pinning Ubuntu 24.04 for Playwright compatibility.
