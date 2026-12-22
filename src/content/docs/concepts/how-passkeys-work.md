---
title: How Passkeys Work
description: Plain-English explanation of passkeys, why they resist phishing, and how they stay backed up.
---

<div class="pds-meta">
  <span>Concept Guide</span>
  <span>Reading time: 3 minutes</span>
</div>

A **passkey** is a modern replacement for a password. Instead of typing a secret word that can be guessed, stolen, or typed into a fake website, your device proves who you are using a pair of mathematically linked cryptographic keys.

## The Wax-Seal (Signature) Analogy

When you create a passkey for a website:

1. Your device (or password manager) creates two linked keys: a **private key** (like a unique personal wax-seal stamp that only you hold) and a **public key** (a reference copy of what your seal looks like).
2. The website receives **only the public key**. Even if the website is breached, the public key cannot be used to forge your stamp.
3. Your **private key never leaves your device or encrypted vault**.
4. To sign in, the website sends a random one-time challenge. You unlock your device with Face ID, Touch ID, Windows Hello, or your PIN, and your device signs the challenge with the private key so the website can verify it against your public key.

```mermaid
sequenceDiagram
    participant You as Your Device / Vault
    participant Site as Real Website (example.com)
    Site->>You: Sends random one-time challenge
    Note over You: Checks domain matches example.com<br/>Prompts Face ID / Touch ID / PIN
    You->>Site: Sends signed response (private key stays on device)
    Site->>Site: Verifies signature with saved public key
    Site-->>You: Signed in!
```

## Why Passkeys Stop Phishing

Every passkey is tied directly to the **exact website address** where you created it.

- If a scammer sends you to `examp1e.com` (with a `1` instead of an `l`), your phone or password manager sees the domain doesn't match `example.com` and **simply refuses to offer the passkey**.
- You cannot accidentally type a passkey into a fake form, because there is nothing to type.

## What If I Lose My Phone?

This is the most common worry about passkeys. Today, most passkeys are **synced passkeys**—meaning they are encrypted and backed up automatically by your password manager (such as Bitwarden or 1Password) or device ecosystem (Apple iCloud Keychain / Google Password Manager).

- If you lose your phone, your passkeys are still available on your other synced devices or when you sign in to a replacement device.
- Keep a **paper emergency sheet** for your primary account / password vault so you can always recover access.

---

## What to Do Next

- **Ready to set them up?** Begin at [Layer 1: Start Here](../../guides/start-here/) or [Securing Your Google Account](../../guides/google-account/).

## External Reading

- [FIDO Alliance — Passkeys Overview](https://fidoalliance.org/passkeys/)
- [Passkeys.dev — Learn About Passkeys](https://passkeys.dev/)
- [Apple Support — About the security of passkeys](https://support.apple.com/en-us/102195)
