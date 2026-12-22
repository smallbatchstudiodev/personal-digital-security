---
title: Authenticator Apps (Phone vs. Computer)
description: Plain-language reference guide explaining where to install an authenticator app, mainstream free choices, and how to avoid fake look-alike apps.
---

<div class="pds-meta">
  <span>Layer 1: Essentials &amp; Reference</span>
  <span>Estimated setup: 2–5 minutes</span>
  <span>Last verified: December 2026</span>
</div>

An **authenticator app** generates rotating 6-digit login codes for Two-Factor Authentication (2FA). Setting one up **first** makes the rest of this guide much smoother—you will use it right away to protect your password vault and email accounts.

## Should I Install It on My Phone or Computer?

**Short answer: Install it on your phone.**

| Device | Should You Install Here? | Why? |
| --- | --- | --- |
| **Phone (iPhone or Android)** | **Yes (Recommended)** | Keeps your 2FA codes on a separate device from your computer, and your phone is always with you when signing in anywhere. |
| **Computer (Mac or Windows)** | **Usually no** *(exception: Apple Passwords on Mac)* | Google Authenticator and Microsoft Authenticator are mobile apps. Keeping codes off your computer also means a compromised laptop doesn't automatically have your 2FA codes. |

:::caution[Watch Out for Fake "Authenticator" Apps]
The Apple App Store and Google Play Store contain many paid or subscription look-alike apps named "Authenticator" that show up in search ads. **Real authenticator apps from Google, Microsoft, and Apple are free.** Always check the publisher name or use the official links below.
:::

> **Note for Apple Account users:** Apple Accounts use Apple's own built-in trusted-device codes (not third-party authenticator apps). You will still use your authenticator app for your password vault (like Bitwarden), Google Account, banking, and other everyday sites.

---

## Mainstream Free Choices

Pick **one** of these three. You do not need more than one authenticator app.

### Google Authenticator
- **Best for:** Anyone on Android or iPhone who wants a simple, familiar free app.
- **Where to install:** Phone (iPhone or Android).
- **Backup tip:** Sign in with your Google Account inside the app to turn on cloud sync—that way your codes aren't lost if your phone breaks. *(Important: If you also use Google Authenticator to protect your Google Account itself, make sure you print your Google backup codes so you aren't caught in a login loop on a new phone.)*
- **Official links:**
  - [Google Help — Get verification codes with Google Authenticator](https://support.google.com/accounts/answer/1066447)
  - Publisher to verify in app stores: **Google LLC**

### Microsoft Authenticator
- **Best for:** People who use a Microsoft / Outlook account or Windows PC, or want an easy free app on iPhone or Android.
- **Where to install:** Phone (iPhone or Android).
- **Backup tip:** Enable **Cloud Backup** in the app's settings (uses iCloud on iPhone or your Microsoft Account on Android) so you can restore codes on a new phone. *(Note: Microsoft Authenticator cloud backups do not transfer between iPhone and Android—keep paper backup codes if you ever switch phone brands.)*
- **Official links:**
  - [Microsoft — Download and set up Microsoft Authenticator](https://www.microsoft.com/en-us/security/mobile-authenticator-app)
  - Publisher to verify in app stores: **Microsoft Corporation**

### Apple Passwords
- **Best for:** People who use **only Apple devices** (iPhone, iPad, Mac) and want zero extra apps to install.
- **Where it lives:** Already built into your iPhone, iPad, and Mac via the **Passwords** app (on iOS 18+ / macOS Sequoia+, or under **Settings → Passwords** on older versions).
- **Phone & Computer bonus:** Because Apple Passwords syncs via iCloud Keychain, your 2FA codes work automatically on both your iPhone and your Mac—and autofill in Safari.
- **Official links:**
  - [Apple Support — Automatically fill in verification codes on iPhone](https://support.apple.com/guide/iphone/automatically-fill-in-verification-codes-ipha6173c19f/ios)

---

## Quick Setup Checklist (Before Moving to Passwords & Vaults)

- [ ] **Pick one option above** and install it on your phone (or open Apple **Passwords** on iPhone).
- [ ] **Turn on the app's built-in cloud backup / sync** if you chose Google Authenticator or Microsoft Authenticator.
- [ ] **Still save paper backup codes** whenever a major account (like Bitwarden, Google, or Microsoft) gives them to you—and set an Account Recovery Contact for Apple. Cloud sync is great, and offline recovery options are your safety net.

---

## Next Step in Layer 1

Now that your authenticator app is ready on your phone, set up your password vault:
- **[Bitwarden Password Manager (Setup & Overview) →](../bitwarden/)**
- Or learn how 2FA methods compare in **[Two-Factor Auth (2FA) Ranked](../two-factor-auth/)**.
