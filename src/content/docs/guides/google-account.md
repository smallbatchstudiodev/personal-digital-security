---
title: Securing Your Google Account
description: Layer 1 quick-start checklist to lock down Gmail, Google Drive, Photos, and your Google sign-in.
---

<div class="pds-meta">
  <span>Layer 1: Action Guide</span>
  <span>Estimated time: 5–10 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Why this matters:** Your Google Account often holds your primary email, which other websites use for password resets. Securing Google protects almost every other account you own.

## Before You Start

- Sign in at [myaccount.google.com/security](https://myaccount.google.com/security).
- Have your password manager open (for example, [Bitwarden](../../concepts/bitwarden/) — or begin at [Start Here](../start-here/)).

---

## Top Priority Actions

- [ ] **Set a strong, unique password for your Google Account.**
  Generate a random 16+ character password in your password manager and save it. Do not reuse this password anywhere else.
  *Why?* Attackers test leaked passwords from other websites against Gmail every day. [Why passwords aren't enough →](../../concepts/why-passwords-arent-enough/)

- [ ] **Turn on 2-Step Verification (2FA).**
  Under **Security → How you sign in to Google → 2-Step Verification**, turn it on. Prefer **Passkeys**, **Google Prompts**, or an **[Authenticator app](../../concepts/authenticator-apps/)** over SMS text messages.
  *Why?* A password alone is no longer enough to stop account takeovers. [Compare 2FA methods →](../../concepts/two-factor-auth/) · [Authenticator apps →](../../concepts/authenticator-apps/)

- [ ] **Create a Passkey for your Google Account on your phone and/or computer.**
  Under **Security → Passkeys and security keys**, click **Create a passkey** and confirm with your fingerprint, face, or device PIN. If your browser asks where to save it, choose your synced password vault (like [Bitwarden](../../concepts/bitwarden/) or Apple Passwords) or save a passkey on each phone and computer you regularly use so losing one device won't lock you out.
  *Why?* Passkeys protect you against fake Google login pages (phishing). [How passkeys work →](../../concepts/how-passkeys-work/)

- [ ] **Save your Google 2-Step Verification backup codes (important!).**
  Inside **2-Step Verification → Backup codes**, generate 10 one-time codes and print or write them down on your paper emergency sheet.
  *Why?* If you lose your phone—especially if you use Google Authenticator synced to this same Google Account—printed backup codes prevent a circular lockout loop when signing in on a new device.

- [ ] **Verify your Recovery Phone and Recovery Email.**
  Under **Security → Ways we can verify it's you**, make sure both are current and belong only to you (never a work email you might lose access to).

---

## Lockout Prevention Check

Before closing settings, confirm you have **at least two ways** to get back into your account if your phone is lost or broken:
1. A printed/written set of **Google backup codes** stored safely at home, **and**
2. A **recovery email** (that is *not* this Gmail address) or a second trusted device.

---

## Optional: Additional Hardening (Layer 2)

Finished the core steps above? Whenever you're ready for extra privacy and security checks *(optional — do later)*, see **[Layer 2: Optional Hardening — Google Account](../../hardening/#google-account)**.

---

## Official Vendor Links

- [Google Account Security Settings](https://myaccount.google.com/security)
- [Google Help — Make your account more secure](https://support.google.com/accounts/answer/46526)
- [Google Help — Sign in with a passkey](https://support.google.com/accounts/answer/13548313)
