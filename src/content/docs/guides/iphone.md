---
title: Securing Your iPhone (iOS)
description: Layer 1 quick-start checklist to protect your iPhone against theft, snooping, and unauthorized access.
---

<div class="pds-meta">
  <span>Layer 1: Action Guide</span>
  <span>Estimated time: 5–10 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Why this matters:** Your phone receives security codes, holds your email and banking apps, and can reset other accounts. Protecting your iPhone protects your whole digital life.

## Before You Start

- Make sure your iPhone is backed up (iCloud or computer) before changing major security settings.
- Know your current iPhone passcode and your Apple Account password (stored in a password manager like [Bitwarden](../../concepts/bitwarden/) or your paper emergency sheet).

---

## Top Priority Actions

- [ ] **Use a strong passcode (6 or more numbers, or a mix of letters and numbers) + Face ID / Touch ID.**
  Go to **Settings → Face ID & Passcode** (or **Touch ID & Passcode**). Avoid 4-digit codes, birthdays, or simple patterns like `123456`.
  *Why?* Someone watching over your shoulder in public can easily memorize a 4-digit PIN and use it to take over your phone.

- [ ] **Turn on Stolen Device Protection.**
  Go to **Settings → Face ID & Passcode → Stolen Device Protection** and switch it **On** (leave "Require Security Delay" on Apple's default **Away from Familiar Locations** so you aren't delayed at home).
  *Why?* Even if a thief watches you enter your passcode and steals your phone, Stolen Device Protection blocks them from changing your Apple Account password or accessing saved passwords without your face or fingerprint. *(Note: This relies on working Face ID or Touch ID—keep your biometric sensor in good working order.)*

- [ ] **Enable Automatic Software Updates.**
  Go to **Settings → General → Software Update → Automatic Updates** and turn on **iOS Updates** and **Security Responses & System Files**.
  *Why?* Security updates patch real-world flaws that attackers actively exploit.

- [ ] **Turn on Find My iPhone (including Find My network and Send Last Location).**
  Go to **Settings → [Your Name] → Find My → Find My iPhone** and enable all three toggles.
  *Why?* Lets you locate, lock, or remotely erase a lost or stolen phone.

- [ ] **Lock down what's visible on the Lock Screen.**
  Go to **Settings → Face ID & Passcode → Allow Access When Locked**. Turn **Off**:
  - **Control Center** (prevents a thief from toggling Airplane Mode to hide the phone — *heads-up: this means you'll unlock your phone first before swiping for the flashlight or quick toggles*)
  - **Accessories** (blocks data/cracking tools plugged into the charging port while locked)
  - **Reply with Message**

---

## Lockout Prevention & Backup Check

- Because your passcode encrypts your iPhone, Apple cannot reset it if forgotten—keep **iCloud Backup** (**Settings → [Your Name] → iCloud → iCloud Backup**) turned **On** so your photos and data stay safely backed up.
- Confirm you set an **Account Recovery Contact** under **Settings → [Your Name] → Sign-In & Security → Account Recovery** (covered in [Securing Your Apple Account](../apple-account/)).

---

## Optional: Additional Hardening (Layer 2)

Finished the core steps above? Whenever you're ready for extra protections like carrier port-out locks, lock-screen notification privacy, and app permission checks *(optional — do later)*, see **[Layer 2: Optional Hardening — iPhone](../../hardening/#iphone)**.

---

## Official Vendor Links

- [Apple Support — About Stolen Device Protection for iPhone](https://support.apple.com/en-us/120340)
- [Apple Support — Set a passcode on iPhone](https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios)
- [Apple Support — Personal Safety User Guide](https://support.apple.com/guide/personal-safety/welcome/web)
