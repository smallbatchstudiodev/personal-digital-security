---
title: Two-Factor Authentication (2FA) Ranked
description: Concept guide comparing 2FA methods—from passkeys and hardware keys to authenticator apps and SMS text messages.
---

<div class="pds-meta">
  <span>Concept Guide</span>
  <span>Reading time: 3 minutes</span>
</div>

**Two-Factor Authentication (2FA)**—also called **Multi-Factor Authentication (MFA)** or **2-Step Verification**—requires a second proof of identity in addition to your password when signing in. Even if an attacker steals your password, 2FA blocks them from entering your account.

Not all 2FA methods are equally strong, though. Here is how they rank from strongest to weakest:

```mermaid
flowchart TD
    A["1. Passkeys & Security Keys — Strongest (Phishing-Resistant)"]
    B["2. Authenticator Apps — Strong (6-digit codes on your phone)"]
    C["3. Trusted-Device Prompts — Good (Verify before approving)"]
    D["4. SMS Text Codes — Basic (Better than nothing)"]
    A --- B --- C --- D
```

## Comparing Your Options

### 1. Passkeys & Hardware Security Keys (Best)
- **Examples:** Synced passkeys in your phone/password manager, or physical USB/NFC keys like YubiKey.
- **Why they win:** They verify the real website address automatically, so they cannot be tricked by fake phishing sites.

### 2. Authenticator Apps (Strong Everyday Choice)
- **Examples:** [Google Authenticator](../authenticator-apps/#google-authenticator), [Microsoft Authenticator](../authenticator-apps/#microsoft-authenticator), [Apple Passwords](../authenticator-apps/#apple-passwords) (built-in verification codes on iPhone/iPad/Mac), or built-in 2FA codes in a password manager.
- **Phone or computer?** Install on your phone — see our [Authenticator Apps reference guide](../authenticator-apps/) for official download links and backup tips.
- **Pros:** Generates 6-digit codes offline on your device; immune to SIM-swap attacks on your phone number.
- **Watch out for:** Make sure you save the backup/recovery codes (or enable encrypted cloud backup in the app) in case you lose your phone.

### 3. Trusted-Device Prompts (Good)
- **Examples:** Google Prompts ("Are you trying to sign in? Tap Yes/No") and Apple trusted-device prompts (tapping **Allow** displays a 6-digit verification code that you type into the new device).
- **Watch out for:** Never tap "Yes" or "Allow" on a prompt you didn't just trigger yourself. Attackers sometimes send repeated sign-in prompts hoping you'll approve one by mistake.

### 4. SMS Text Messages (Use Only When Nothing Better Is Offered)
- **Why it's weaker:** Attackers can trick mobile carriers into transferring your phone number to their SIM card (**SIM swapping**) or read codes on a locked phone screen.
- **Still worth using?** **Yes—SMS 2FA is dramatically better than no 2FA at all.** Many banks still only offer SMS; turn it on, and upgrade to an authenticator app or passkey whenever a service supports it.

---

## What to Do Next

- **Turn on 2FA now:** Install an [Authenticator App](../authenticator-apps/), begin at [Start Here](../../guides/start-here/), and lock down [Your Google Account](../../guides/google-account/).

## External Reading

- [CISA — Turn On Multifactor Authentication](https://www.cisa.gov/secure-our-world/turn-mfa)
- [2FA Directory — Check which 2FA methods your favorite websites support](https://2fa.directory/)
- [EFF — How to: Enable Two-Factor Authentication](https://ssd.eff.org/module/how-enable-two-factor-authentication)
