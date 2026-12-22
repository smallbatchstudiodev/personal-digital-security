---
title: Password Managers & Vaults
description: Concept guide explaining how password vaults encrypt your logins, what happens if a vault provider is breached, and how recovery works.
---

<div class="pds-meta">
  <span>Concept Guide</span>
  <span>Reading time: 3 minutes</span>
</div>

A **password manager** (or **password vault**) is an encrypted digital safe that generates, stores, and autofills unique passwords and passkeys for every website you use. You only have to remember **one** strong master passphrase to unlock the safe.

## "Isn't Putting All My Passwords in One Place Risky?"

It's a fair question—putting all your keys in one safe sounds scary until you compare it to the alternative: reusing the same 2–3 passwords across 100 websites (where *any* single website breach exposes all of them).

Reputable password managers use **zero-knowledge, end-to-end encryption**:

```mermaid
flowchart LR
    A["Your Device<br/>(Master Passphrase)"] -->|"Encrypts vault locally"| B["Scrambled (Encrypted) Code"]
    B -->|"Synced over internet"| C["Provider Cloud Server<br/>(Cannot read your data)"]
    C -->|"Synced to your other devices"| D["Your Phone / Laptop<br/>(Unlocks locally)"]
```

- Your vault is locked and unlocked **on your own device** using your master passphrase.
- The provider's servers only store scrambled, encrypted data—they cannot read your passwords and cannot reset your master passphrase.
- Even if the provider's servers were copied by an attacker, your vault remains locked behind your strong master passphrase (and 2FA).

## Built-In Browser Passwords vs. Dedicated Vaults

| Feature | Dedicated Vault (e.g., Bitwarden, 1Password) | Built-In (Apple Passwords / Google Password Manager) |
| --- | --- | --- |
| Works across iPhone, Android, Mac, Windows | Yes | Best within one ecosystem |
| Independent of your browser | Yes | Tied to Chrome / Safari / OS |
| Separate master passphrase & 2FA | Yes | Tied to device / Apple / Google login |
| Easy emergency recovery & sharing | Strong | Basic |

**Rule of thumb:** If you use a mix of devices (for example, an iPhone and a Windows PC), a cross-platform vault like **Bitwarden** makes life much easier. If you only use Apple devices, **Apple Passwords** is a solid step up from reusing passwords.

## Why the Paper Emergency Sheet Matters

Because zero-knowledge providers cannot reset your master passphrase, **forgetting it means losing access to your vault**. Writing your master passphrase and vault 2FA recovery code on paper and storing it securely at home (like a passport or birth certificate) helps prevent accidentally locking yourself out.

---

## What to Do Next

- **Ready to set up a vault?** Follow [Bitwarden Setup & Overview](../bitwarden/) or begin at [Layer 1: Start Here](../../guides/start-here/).

## External Reading

- [Bitwarden — How Encryption Works](https://bitwarden.com/help/what-encryption-is-used/)
- [EFF Surveillance Self-Defense — Creating Strong Passwords & Managers](https://ssd.eff.org/module/creating-strong-passwords)
- [Consumer Reports — Password Manager Guide](https://www.consumerreports.org/electronics-computers/password-managers/)
