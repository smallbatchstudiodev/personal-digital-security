---
title: Securing Your macOS Computer
description: Layer 1 quick-start checklist to protect your MacBook or iMac with disk encryption, automatic updates, firewall, and backups.
---

<div class="pds-meta">
  <span>Layer 1: Action Guide</span>
  <span>Estimated time: 5–10 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Why this matters:** Your laptop or desktop stays signed in to browsers, email, and cloud drives. Turning on disk encryption, automatic updates, and screen lock ensures a lost or stolen Mac cannot expose your personal files.

## Before You Start

- Make sure your Apple Account is secured ([Securing Your Apple Account](../apple-account/)).
- Have your password manager ready (for example, [Bitwarden](../../concepts/bitwarden/)).

---

## Top Priority Actions

- [ ] **Turn on FileVault (Full-Disk Encryption).**
  Go to **System Settings → Privacy & Security → FileVault** and click **Turn On**. Save the recovery key securely (in your password manager and/or on your paper emergency sheet, or link it to your Apple Account).
  *Why?* Without FileVault, someone with physical access to a stolen Mac may be able to read files off the drive.

- [ ] **Enable Automatic Software Updates.**
  Go to **System Settings → General → Software Update → Automatic Updates** (click the `i` info icon) and turn on **Check for updates**, **Download new updates**, **Install macOS updates**, and **Install Security Responses and system files**.
  *Why?* Timely updates close vulnerabilities that malware and malicious websites exploit.

- [ ] **Require a strong login password immediately after sleep or screen saver.**
  Go to **System Settings → Lock Screen**:
  - Set **Start Screen Saver when inactive** / **Turn display off** to **5 minutes** (or less).
  - Set **Require password after screen saver begins or display is turned off** to **Immediately**.
  - Enable **Touch ID** if your Mac supports it.

- [ ] **Turn on the macOS Firewall.**
  Go to **System Settings → Network → Firewall** and switch it **On**.
  *Why?* Blocks unwanted incoming network connections, especially on public Wi-Fi (cafes, hotels, airports).

- [ ] **Turn on Find My Mac (and verify Location Services).**
  Go to **System Settings → [Your Name] → iCloud → Find My Mac** and make sure it is **On**. Also check **System Settings → Privacy & Security → Location Services** is **On** so your Mac can report its location if lost.
  *Why?* Lets you locate, lock, or remotely wipe a lost or stolen Mac.

---

## Lockout Prevention & Backup Check

- Store your **Mac login password**—and your **FileVault Recovery Key**, if you chose a recovery key rather than Apple Account unlock—in your password manager and on your paper emergency sheet so you can always unlock your drive.
- Keep automatic backups turned **On** via **Time Machine** (**System Settings → General → Time Machine** with **Encrypt Backup** checked on an external drive) or an encrypted cloud backup so hardware failure, theft, or ransomware never costs you your files.

---

## Optional: Additional Hardening (Layer 2)

Finished the core steps above? Whenever you're ready for extra protections like app-source checks, unused Sharing toggles, and Standard user accounts *(optional — do later)*, see **[Layer 2: Optional Hardening — macOS](../../hardening/#macos)**.

---

## Official Vendor Links

- [Apple Support — Protect data on your Mac with FileVault](https://support.apple.com/en-us/102521)
- [Apple Support — Keep your Mac up to date](https://support.apple.com/en-us/108382)
- [Apple Support — Block connections to your Mac with a firewall](https://support.apple.com/guide/mac-help/block-connections-to-your-mac-with-a-firewall-mh34041/mac)
