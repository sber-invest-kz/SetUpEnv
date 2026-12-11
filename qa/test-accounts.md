# Sber-Invest Test accounts

Shared accounts for manual checks, Playwright suites, and health-check on the Test environment: https://test.sber-invest.kz (API https://back-test.sber-invest.kz). Do not use them in production.

All accounts deliver mail to one inbox, `sberinvestkz@gmail.com`, through plus addresses. Every account uses the same password.

## Passwords

Passwords are kept in Bitwarden, collection **Sber TEST**. Ask the workspace owner for an invitation.

- **Sber TEST — accounts**: the shared account password and the administrator address.
- **Gmail app password**: IMAP access to `sberinvestkz@gmail.com` for activation, password reset, and application emails.

Copy the values into your local `.env` using the variable names in [example.env](../example.env). Git ignores `.env`. Keep passwords out of Git, commands, agent messages, trackers, screenshots, and traces.

## Accounts

| Role | Email | Variable | Use |
| --- | --- | --- | --- |
| Administrator | in Bitwarden | `E2E_ADMIN_EMAIL` | Control panel, role assignment |
| Client manager / commercial department | sberinvestkz+manager@gmail.com | `E2E_MANAGER_EMAIL` | Journal, services administration |
| Senior consultant | sberinvestkz+seniorconsultant@gmail.com | `E2E_SENIOR_CONSULTANT_EMAIL` | Journal, consultant supervision |
| Consultant | sberinvestkz+consultant@gmail.com | `E2E_CONSULTANT_EMAIL` | Journal, client work |
| Second consultant | sberinvestkz+consultant2@gmail.com | `E2E_CONSULTANT2_EMAIL` | Isolation between consultants |
| Observer | sberinvestkz+observer@gmail.com | `E2E_OBSERVER_EMAIL` | Read-only access to a Journal board, granted per board |
| Moderator | sberinvestkz+moderator@gmail.com | `E2E_MODERATOR_EMAIL` | Content moderation; expected to have no Journal access |
| Author / outside employee | sberinvestkz+outsider@gmail.com | `E2E_OUTSIDER_EMAIL` | Articles; expected to have no Journal access |
| SEO optimizer | sberinvestkz+seo@gmail.com | `E2E_SEO_EMAIL` | SEO tools; expected to have no Journal access |
| Partner | sberinvestkz+partner@gmail.com | `E2E_PARTNER_EMAIL` | Partner pages, services, and clients; active membership |
| Partner employee | sberinvestkz+partnerstaff@gmail.com | `E2E_PARTNER_STAFF_EMAIL` | Partner organization checks |
| Client | sberinvestkz+client@gmail.com | `E2E_CLIENT_EMAIL` | Cabinet, applications, documents |
| Second client | sberinvestkz+client2@gmail.com | `E2E_CLIENT2_EMAIL` | Isolation between clients, Inbox routing |
| Club member | sberinvestkz+member@gmail.com | `E2E_MEMBER_EMAIL` | Sber-Invest membership features; active membership |

The partner and club member memberships are active until 11 December 2027 and have autopayment turned off.

## Rules

- Do not change the password, email, role, or membership of these accounts. Tests that change a profile must restore it.
- Tests that create data must mark it and delete it afterwards.
- For a new account, register a fresh plus address on the same inbox, for example `sberinvestkz+hc-<id>@gmail.com`, rather than reusing a shared one.
