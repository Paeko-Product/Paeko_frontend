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

[PR #1](https://github.com/Paeko-Product/Paeko_frontend/pull/1) is open. [GitHub Actions](https://github.com/Rexzy2005/Paeko_frontend/actions/runs/51276389963) passed the build and the first 10 browser checks. Follow-up changes address two lint warnings and add OTP purchase return coverage on both viewports. Vercel preview requires deployment authorization.

## Wallet overview

Removed the account details card, personal greeting and identifying header text. The wallet fills the overview row. The profile icon opens the dedicated profile page. Desktop and mobile CI cover identity visibility and profile navigation.

## Live data only

Removed all sample quotes, fictional payout details and simulated order tracking from the app. Unavailable features carry a Soon badge. Token logos for USDT, USDC, BTC and ETH are served locally from public/tokens. Wallet and activity availability follow the configured API paths. Synthetic authentication fixtures remain isolated to GitHub browser tests.

## Scrollbar-free navigation

Hide scrollbar tracks and thumbs throughout the frontend while preserving native scrolling. Compact the dashboard on shorter screens, refine wallet spacing, and provide larger mobile controls. The mobile menu supports Escape and restores keyboard focus. GitHub Actions covers page scrolling, short navigation panels and mobile dismissal.

## Mobile account navigation

Home, Exchange, Transactions and More now sit in a fixed bottom bar below 801px. More opens the existing sidebar with a fading backdrop, keyboard dismissal and reduced motion support. The mobile account header retains the title and profile shortcut. Desktop keeps the sidebar.
