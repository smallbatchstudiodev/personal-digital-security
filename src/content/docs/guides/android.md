---
title: Securing Your Android Phone
description: Layer 1 quick-start checklist to protect your Android phone against theft, malware, and unauthorized account access.
---

<div class="pds-meta">
  <span>Layer 1: Action Guide</span>
  <span>Estimated time: 5–10 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Why this matters:** Your Android phone holds your email, banking apps, and 2FA codes. Because Android menus vary slightly between Pixel, Samsung, and other brands, use the search bar at the top of **Settings** if a label looks slightly different.

## Before You Start

- Make sure your Google Account is secured first ([Securing Your Google Account](../google-account/)).
- Have your password manager installed (for example, [Bitwarden](../../concepts/bitwarden/)).

---

## Top Priority Actions

- [ ] **Set a strong Screen Lock (6+ digit PIN or password) + Fingerprint / Face Unlock.**
  Go to **Settings → Security & privacy → Device unlock → Screen lock**. Avoid 4-digit PINs or simple swipe patterns (smudges on the glass make patterns easy to guess).
  *Why?* A strong screen lock protects everything on your phone if it is lost or stolen.

- [ ] **Install pending Android and Google Play System Updates.**
  Go to **Settings → System → Software updates** (or **Settings → Software update** on Samsung) and install both **System update** and **Google Play system update**. Turn on automatic updates.
  *Why?* Updates close real security holes that attackers actively target.

- [ ] **Turn on Find My Device and Theft Protection.**
  Go to **Settings → Security & privacy → Device finders → Find My Device** (enable **Find your offline devices**). Also check **Settings → Google → All services → Theft protection** and turn on **Theft Detection Lock** and **Offline Device Lock** if available on your device.
  *Why?* Helps lock the screen automatically if someone snatches your phone and lets you locate or erase it remotely.

- [ ] **Keep Google Play Protect turned On and only install apps from trusted stores.**
  Open the **Google Play Store → Profile icon → Play Protect → Settings** and make sure **Scan apps with Play Protect** is enabled. Avoid downloading or installing apps from links in text messages, emails, or pop-up ads.
  *Why?* Most Android malware comes from fake apps downloaded outside the official Play Store.

- [ ] **Hide sensitive notifications on the Lock Screen.**
  Go to **Settings → Notifications → Notifications on lock screen** and choose **Hide sensitive content** (or **Don't show any notifications**).
  *Why?* Prevents someone holding your locked phone from reading 2FA codes or private texts.

---

## Lockout Prevention & Backup Check

- Because your screen lock PIN/password encrypts your phone, it cannot be reset without erasing the device—confirm **Google Backup** / **Backup by Google One** (**Settings → Google → Backup** or **Settings → System → Backup**) is turned **On** so your contacts, photos, and data stay safely backed up.
- Confirm you can sign in to your Google Account from another device (and have your Google backup codes stored safely at home) so you can use **Find My Device** if your phone goes missing.

---

## Optional: Additional Hardening (Layer 2)

Finished the core steps above? Whenever you're ready for extra protections like carrier port-out locks, screen timeout, and app permission checks *(optional — do later)*, see **[Layer 2: Optional Hardening — Android](../../hardening/#android)**.

---

## Official Vendor Links

- [Android Security & Privacy Hub](https://www.android.com/safety/)
- [Google Help — Protect your Android device](https://support.google.com/android/answer/9079646)
- [Google Help — Be ready to find a lost Android device](https://support.google.com/android/answer/3265955)
