---
title: Bitwarden Password Manager (Setup & Overview)
description: Layer 1 setup checklist and concept overview for Bitwarden—master passphrase, vault 2FA, emergency sheet, and Core 4 accounts.
---

<div class="pds-meta">
  <span>Layer 1: Essentials + Overview</span>
  <span>Estimated setup: 15–20 minutes</span>
  <span>Last verified: December 2026</span>
</div>

> **Disclaimer:** Bitwarden is highlighted here as a well-regarded, open-source, cross-platform example—not a sponsored endorsement. Always do your own research and compare options (such as 1Password or Apple Passwords) to find what fits you best. [Read full disclaimer →](../../disclaimer/)

## Quick-Start Setup Checklist

- [ ] **Pick and write down your Master Passphrase on your paper Emergency Sheet first.**
  Choose 4–6 unrelated random words—for example, a pattern like `maple-bicycle-cloud-teapot` *(do not use this exact example; pick your own unrelated words, not a famous quote or personal info)*. Never use this passphrase on any other website, and store the paper sheet somewhere physically safe at home.
  *Why?* Length beats complexity—a 4–5 word random passphrase is easy to type and extremely hard for computers to guess, and writing it down first matters because Bitwarden uses zero-knowledge encryption and **cannot reset your master passphrase** if you forget it.
- [ ] **Create your free Bitwarden account** at [vault.bitwarden.com](https://vault.bitwarden.com/) using your primary email address and the master passphrase you just wrote down.
- [ ] **Turn on Two-Step Login (2FA) for your Bitwarden account and save the recovery code.**
  In the Bitwarden Web Vault, go to **Settings → Security → Two-step login** and enable your [authenticator app](../authenticator-apps/) (such as [Google Authenticator](../authenticator-apps/#google-authenticator), [Microsoft Authenticator](../authenticator-apps/#microsoft-authenticator), or [Apple Passwords](../authenticator-apps/#apple-passwords)). Then click **View recovery code** at the top of the Two-step login page, re-enter your master passphrase, and write that recovery code on your paper emergency sheet.
- [ ] **Install the official Bitwarden app on your phone and the browser extension on your computer.**
  Configure **Vault Timeout** to lock automatically (e.g., 15–30 minutes). On your phone, enable Face ID / Touch ID / fingerprint unlock. In your computer's browser extension, set a quick **PIN** to unlock—or also install the **Bitwarden Desktop app** if you want Touch ID / Windows Hello in your browser *(on Mac Safari, install the Bitwarden app from the Mac App Store and enable it in **Safari → Settings → Extensions**)*.
- [ ] **Turn on AutoFill on your phone right away (so using Bitwarden feels effortless).**
  - **iPhone:** Go to **Settings → General → AutoFill & Passwords**, turn on **AutoFill Passwords and Passkeys**, and select **Bitwarden**.
  - **Android:** Go to **Settings → Passwords, passkeys & accounts** and select **Bitwarden** as your preferred service for passwords and passkeys.
  *Why?* Without AutoFill turned on, copying and pasting passwords by hand gets annoying fast—AutoFill makes logging in effortless and refuses to fill passwords on fake phishing sites.
- [ ] **Plan to update your "Core 4" accounts next** (don't try to fix 200 accounts in one day):
  You will update your **Google** and **Apple** accounts in the next guides right after this; later, come back to give your **banking** and **mobile phone carrier** accounts unique random passwords stored in Bitwarden.
- [ ] **Let Bitwarden generate every new password (16+ random characters) and autofill logins.**
  *Why?* Autofill checks the real website address and refuses to fill your password on look-alike phishing sites.
- [ ] **Check past data breaches (optional, 1 minute).**
  Enter your email at [Have I Been Pwned](https://haveibeenpwned.com/) to see if old breaches exposed passwords you might still be reusing.

---

## How Bitwarden Works (Concept Overview)

Bitwarden is frequently recommended by independent security reviewers because its **free tier** includes unlimited logins, unlimited synced devices (iPhone, Android, Mac, Windows), and passkey storage; its source code is **open-source and audited**; and your vault uses **zero-knowledge encryption** (encrypted on your own device before syncing). [How password vaults work →](../password-vaults/)

```mermaid
flowchart TD
    M["Master Passphrase + Vault 2FA"] --> V["Encrypted Bitwarden Vault"]
    M -.->|"Write on paper"| E["Paper Emergency Sheet (At Home)"]
    V --> P["Phone App (iOS / Android)"]
    V --> B["Browser Extension"]
    V --> D["Desktop App (Optional)"]
```

### Free vs. Paid (Personal)

| Feature | Free Account | Premium (Low Annual Cost) |
| --- | --- | --- |
| Unlimited logins, notes &amp; passkeys | Yes | Yes |
| Unlimited synced devices | Yes | Yes |
| Two-factor login (Authenticator app / Email) | Yes | Yes |
| Built-in 6-digit 2FA code generator for your accounts | No (use your free [authenticator app](../authenticator-apps/)) | Yes |
| Physical USB security key login (e.g., YubiKey) | Limited / Passkey | Full support |
| Emergency Access (trusted person request) | No | Yes |
| Vault health reports &amp; breach checks | Basic | Full |

*Tip:* You do **not** need to pay to get strong security. Start with the **Free** plan paired with a mainstream free [authenticator app](../authenticator-apps/), and upgrade later only if you want convenience features like Emergency Access.

---

## Official Bitwarden Resources

- [Bitwarden Getting Started Guide](https://bitwarden.com/help/getting-started-webvault/)
- [Bitwarden — Two-Step Login (2FA) Setup](https://bitwarden.com/help/setup-two-step-login/)
- [Bitwarden — How Encryption Works](https://bitwarden.com/help/what-encryption-is-used/)
- [Bitwarden — Emergency Sheet Template &amp; Recovery](https://bitwarden.com/resources/bitwarden-password-manager-emergency-sheet/)

## Next Step in Layer 1

Now that your vault is set up, lock down your primary accounts: **[Securing Your Google Account →](../../guides/google-account/)** or **[Securing Your Apple Account →](../../guides/apple-account/)**
