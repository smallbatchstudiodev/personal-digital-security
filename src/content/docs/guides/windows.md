---
title: Securing Your Windows Computer
description: Layer 1 quick-start checklist to protect your Windows 11 PC with Device Encryption/BitLocker, Windows Security, updates, and backups.
---

<div class="pds-meta">
  <span>Layer 1: Action Guide</span>
  <span>Estimated time: 5–10 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Why this matters:** A personal Windows PC often stores tax documents, saved browser sessions, and photos. Built-in Windows security tools are strong once turned on—you usually do not need third-party "cleaner" or paid antivirus suites.

## Before You Start

- Have your Microsoft account login (or local Windows password) and password manager ready (for example, [Bitwarden](../../concepts/bitwarden/)).
- Make sure your Microsoft account has a unique password and 2FA enabled at [account.microsoft.com/security](https://account.microsoft.com/security).

---

## Top Priority Actions

- [ ] **Turn on Device Encryption (or BitLocker) and save the recovery key.**
  Go to **Settings → Privacy & security → Device encryption** (or search **Manage BitLocker** on Windows Pro) and switch it **On**. *(Note: On Windows Home, Device Encryption requires signing in with a Microsoft Account and compatible hardware; if you don't see the option, your PC may not support it.)* Save a copy of your **48-digit BitLocker Recovery Key** (in your Microsoft account, password manager, and printed on your paper emergency sheet).
  *Why?* Protects your files if your laptop is lost or stolen—and keeping the printed key prevents lockouts, since routine Windows/BIOS updates occasionally ask for it on reboot.

- [ ] **Confirm Windows Update is enabled and up to date.**
  Go to **Settings → Windows Update** and click **Check for updates**. Install all pending security updates and allow restarts.
  *Why?* Unpatched software is one of the easiest ways malware gets onto a PC.

- [ ] **Verify Windows Security (Microsoft Defender) & Firewall are all green.**
  Open the **Windows Security** app from the Start menu and confirm:
  - **Virus & threat protection** shows a green checkmark (Real-time protection On)
  - **Firewall & network protection** shows green checkmarks for all listed networks
  - **App & browser control → SmartScreen** is On
  *Why?* Microsoft Defender is built-in, free, and consistently scores among top antivirus tools without slowing down your PC or nagging you.

- [ ] **Lock your screen automatically and use Windows Hello (PIN / Fingerprint / Face).**
  Go to **Settings → Accounts → Sign-in options**:
  - Set up **Windows Hello** (PIN/biometrics).
  - Under **If you've been away, when should Windows require you to sign in again?**, choose **Every time**.
  - Under **Settings → System → Power & battery → Screen and sleep**, set the screen to turn off after **5 minutes** (or less).

- [ ] **Turn on Find My Device.**
  Go to **Settings → Privacy & security → Find my device** and switch it **On**.
  *Why?* Lets you locate and remotely lock a lost or stolen laptop from your Microsoft account.

---

## Lockout Prevention & Backup Check

- Confirm your **BitLocker / Device Encryption Recovery Key** is saved safely (both in your Microsoft account at `account.microsoft.com/devices/recoverykey` and on your paper emergency sheet), and make sure your Microsoft account has 2FA and a current recovery email/phone.
- Back up your important files automatically with **OneDrive** folder backup (or copy them regularly to an external USB drive that you unplug when finished) to protect against hardware failure, theft, or ransomware.

---

## Optional: Additional Hardening (Layer 2)

Finished the core steps above? Whenever you're ready for extra protections like Standard user accounts and advanced ransomware folder controls *(optional — do later)*, see **[Layer 2: Optional Hardening — Windows](../../hardening/#windows)**.

---

## Official Vendor Links

- [Microsoft Support — Stay protected with Windows Security](https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963)
- [Microsoft Support — Device encryption in Windows](https://support.microsoft.com/en-us/windows/device-encryption-in-windows-ad5dcf4b-dbe0-2331-228f-7925c2a3012d)
- [Microsoft Support — Find your BitLocker recovery key](https://support.microsoft.com/en-us/windows/find-your-bitlocker-recovery-key-6b71ad27-0b89-ea08-f143-056f5ab347d6)
