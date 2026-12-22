---
title: Optional Additional Hardening (Layer 2)
description: Optional secondary security and privacy tweaks for accounts, phones, and computers—meant to be tackled later after finishing Layer 1.
---

<div class="pds-meta">
  <span>Layer 2: Optional Hardening</span>
  <span>Optional — Do Later</span>
  <span>Last verified: December 2026</span>
</div>

> **Do Layer 1 first.** Every step on this page is **optional**. If you already completed the core Layer 1 checklists for your accounts and devices, you have covered the highest-impact protections. Come back here on a rainy weekend if you want extra defense-in-depth.

---

## Google Account

*(Core checklist: [Securing Your Google Account](../guides/google-account/))*

- [ ] **Review "Your devices" and sign out of anything unfamiliar.**
  At [myaccount.google.com/security](https://myaccount.google.com/security), go to **Your devices → Manage all devices** and sign out of old phones, shared computers, or anything you don't recognize.
- [ ] **Audit Third-Party Apps connected to your Google Account.**
  Go to **Security → Your connections to third-party apps & services**. Remove old apps, quizzes, or services you no longer use—especially any with access to Gmail or Google Drive.
- [ ] **Turn on Enhanced Safe Browsing for your account.**
  Under **Security → Enhanced Safe Browsing for your account**, enable it for stronger warnings against phishing links and malicious downloads in Chrome and Gmail.
- [ ] **Run Google's built-in Security Checkup.**
  Visit [myaccount.google.com/security-checkup](https://myaccount.google.com/security-checkup) to catch any leftover warnings.

---

## Apple Account

*(Core checklist: [Securing Your Apple Account](../guides/apple-account/))*

- [ ] **Set up a Legacy Contact (optional estate planning).**
  Go to **Settings** (iPhone) or **System Settings** (Mac) **→ [Your Name] → Sign-In & Security → Legacy Contact** to generate an Access Key for a trusted person in case of an emergency.
- [ ] **Review "Sign in with Apple" apps.**
  Go to **Sign-In & Security → Sign in with Apple** and revoke access for old apps you no longer use.
- [ ] **Advanced users only — iCloud Advanced Data Protection.**
  Under **iCloud → Advanced Data Protection**, Apple offers end-to-end encryption for iCloud Backups, Photos, and Notes. **Caution:** Only consider this if you have a reliable Account Recovery Contact and understand that Apple **cannot** recover your data (and cannot unlock FileVault via iCloud) if you lose access.

---

## iPhone

*(Core checklist: [Securing Your iPhone (iOS)](../guides/iphone/))*

- [ ] **Protect your phone number (Carrier Port-Out Lock + eSIM).**
  Log into your mobile carrier account and turn on **number transfer / port-out protection** (save your carrier PIN in your vault). If your iPhone still uses a physical SIM card, switching to an **eSIM** with your carrier stops someone from popping the SIM card out. *(If you keep a physical SIM and turn on **Settings → Cellular → SIM PIN**, look up your carrier's default SIM PIN first—do **not** guess, as 3 wrong tries locks your SIM—and write your new SIM PIN on your emergency sheet.)*
- [ ] **Hide notification previews when locked.**
  Go to **Settings → Notifications → Show Previews** and choose **When Unlocked** so nobody holding your locked phone can read 2FA codes or private texts.
- [ ] **Set a short Auto-Lock timer.**
  Go to **Settings → Display & Brightness → Auto-Lock** and choose **30 seconds** or **1 minute**.
- [ ] **Review App Permissions (Location, Photos, Microphone, Camera).**
  Go to **Settings → Privacy & Security** and trim access for apps that don't need your precise location or full photo library.

---

## Android

*(Core checklist: [Securing Your Android Phone](../guides/android/))*

- [ ] **Protect your phone number (Carrier Port-Out Lock + eSIM).**
  Log into your mobile carrier account and turn on **number transfer / port-out protection** (save your carrier PIN in your vault). If your phone still uses a physical SIM card, switching to an **eSIM** stops physical SIM removal. *(If you keep a physical SIM and enable **Settings → Security & privacy → More security & privacy → SIM lock**, look up your carrier's default SIM PIN first—do **not** guess, as 3 wrong tries locks your SIM—and write your new SIM PIN on your emergency sheet.)*
- [ ] **Set a short Screen Timeout.**
  Go to **Settings → Display → Screen timeout** and choose **30 seconds** or **1 minute**.
- [ ] **Review App Permissions.**
  Check **Settings → Security & privacy → Privacy → Permission manager** and trim unnecessary Location, Camera, Microphone, and SMS permissions.

---

## macOS

*(Core checklist: [Securing Your macOS Computer](../guides/macos/))*

- [ ] **Only allow apps from trusted sources.**
  Go to **System Settings → Privacy & Security → Security** and confirm **Allow applications from** is set to **App Store & Known Developers**. Never bypass warnings to run random downloads from ads or emails.
- [ ] **Keep your web browser updated.**
  Whether you use Safari, Chrome, Firefox, or Brave, confirm automatic updates are enabled and your password vault extension (from [Bitwarden](../concepts/bitwarden/)) is active so autofill and passkeys protect you against phishing sites.
- [ ] **Turn off unused Sharing services.**
  Go to **System Settings → General → Sharing** and turn **Off** anything you don't actively use (such as Remote Login, Screen Sharing, or File Sharing).
- [ ] **Use a Standard user account for everyday browsing (advanced, high impact).**
  If you share your Mac or want extra protection against malware, create a separate Administrator account and use a **Standard** account for daily work (**System Settings → Users & Groups**).

---

## Windows

*(Core checklist: [Securing Your Windows Computer](../guides/windows/))*

- [ ] **Keep your web browser updated.**
  Confirm automatic updates are enabled in Chrome, Edge, or Firefox and your password vault extension (from [Bitwarden](../concepts/bitwarden/)) is active so autofill and passkeys protect you against look-alike phishing sites.
- [ ] **Use a Standard user account for everyday browsing (advanced, high impact).**
  If you share your PC or want extra protection against malware, create a separate Administrator account and use a **Standard** account for daily work (**Settings → Accounts → Other users**).
- [ ] **Advanced users only — Controlled Folder Access (Ransomware Protection).**
  In **Windows Security → Virus & threat protection → Ransomware protection**, Windows offers **Controlled folder access** to block unknown apps from modifying your Documents and Pictures folders. *(Note: This occasionally blocks legitimate programs like photo editors or printers until you manually allow them.)*
