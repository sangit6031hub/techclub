---
title: "Project 1: teacher verification for a community school"
keywords: project, teacher verification, QR code, digital wallet, signed token, privacy, identity, community school
summary: Build a way for anyone to check that a teacher is registered with the community school, using a QR code verification page or a digital wallet pass, and compare the two.
---

# Project 1: teacher verification for a community school

**Status:** Stage 7 project. Plan it first, then build the smallest version that works.

## Goal

Let a parent, student, or partner confirm in a few seconds that a teacher is registered with the school. The check shows the teacher's **name, photo, role, school, and whether the registration is currently valid**, and nothing more.

## Learning objectives

- design a trust process for people, not only for software;
- create a signed token that cannot be forged without a secret;
- compare a QR verification site with a digital wallet pass; and
- handle personal data (photos, names) with consent and minimum collection.

## Choose a verification method

There are two main options. You may build either, or both.

### Option A: QR verification site

Each teacher gets a card or a printed code. The QR code opens a URL such as `https://verify.example.org/t/T-1042?sig=…`. The page checks the signature and the status on the server, then shows the name and photo.

| Pros | Cons |
|---|---|
| Works on any phone camera; no app | Needs internet at the moment of checking |
| Simple to build as a DIY project | A link can be copied or shared; the page must check status, not just the signature |
| Revoking a teacher is one database change | You must host and keep a dynamic app running |
| Easy to update the photo or role | The page is public unless you add access control |

### Option B: digital wallet pass

The school issues a pass to Apple Wallet or Google Wallet. The pass carries the name, photo, and a barcode with a signed value. A verifier scans the barcode or taps the pass.

| Pros | Cons |
|---|---|
| Familiar, looks official, shows offline | Needs platform developer accounts and signing certificates, which can have fees and approval steps |
| The holder controls the pass | Revoking a pass is harder; you must update or expire it and may need a check on the server anyway |
| Good for people who carry a phone everywhere | Harder for a first DIY project; platform rules change |
| Can include a QR link as a fallback | A photo stored in a wallet pass is harder to remove later |

**Recommendation:** start with Option A. It is easier to revoke, easier to explain, and works for everyone. Add a wallet pass later with a QR link inside it, once the verification rules are stable.

## Data to show and data not to show

Show: full name as the teacher wishes it shown, photo (with consent), role, school name, subjects taught, status (valid, expired, revoked), and the valid-until date.

Do not show: home address, phone number, date of birth, identity document numbers, children's information, or a full history.

## How the token works

The QR link carries a small signed token: teacher ID, expiry time, and a signature made with a secret key that only the school server knows. Anyone can read the teacher ID, but nobody can change it or extend the expiry without the key.

The example below uses only Python's standard library. It was run and gives these outputs: valid, expired, tampered, and malformed.

```python
import hashlib
import hmac
import time

SECRET = b"replace-with-a-long-random-secret-kept-out-of-git"


def make_token(teacher_id: str, expires_at: int) -> str:
    message = f"{teacher_id}|{expires_at}".encode()
    signature = hmac.new(SECRET, message, hashlib.sha256).hexdigest()
    return f"{teacher_id}|{expires_at}|{signature}"


def check_token(token: str, now: int | None = None) -> tuple[bool, str]:
    parts = token.split("|")
    if len(parts) != 3:
        return False, "malformed token"
    teacher_id, expires_text, signature = parts
    try:
        expires_at = int(expires_text)
    except ValueError:
        return False, "malformed expiry"
    expected = hmac.new(SECRET, f"{teacher_id}|{expires_at}".encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(signature, expected):
        return False, "signature does not match"
    if (now if now is not None else int(time.time())) > expires_at:
        return False, "expired"
    return True, f"valid for teacher {teacher_id}"


if __name__ == "__main__":
    now = 1_800_000_000
    token = make_token("T-1042", now + 3600)
    print(check_token(token, now))
    print(check_token(token, now + 7200))
    print(check_token(token.replace("T-1042", "T-9999"), now))
    print(check_token("garbage", now))
```

```text
(True, 'valid for teacher T-1042')
(False, 'expired')
(False, 'signature does not match')
(False, 'malformed token')
```

Replace the secret with a long random value stored in an environment variable. Never commit it.

## Steps

1. Write the rules: who is eligible, who approves, how long a registration lasts, and how a teacher is removed.
2. Get written consent from each teacher for name, photo, and role to be shown publicly.
3. Build a small database table: teacher ID, display name, role, photo file, status, valid-until date.
4. Build the verification page: read the token, check signature and expiry, look up the status, and show only the allowed fields.
5. Generate a QR code for each teacher that points to the page, and print cards for teachers.
6. Test the flow on a phone: valid card, expired card, revoked teacher, and a tampered link.
7. Add a "report a problem" contact and a log of checks, without storing the visitor's personal details.

## Common mistakes

- Verifying only the signature and forgetting to check revocation.
- Showing a home address or phone number "because it is public anyway".
- Putting the signing secret in the QR code, the page source, or the repository.
- Using one token forever, with no expiry.

## Checkpoint

For your design, answer: Which option did you choose and why? What happens when a teacher leaves on the same day? What does a stranger see if they copy the link?

## Responsible-use note

This tool makes claims about real people. Check the list with the community before launch, correct mistakes quickly, and never use a photo without permission. A verification page can also be abused to shame someone; keep the rules for removal clear and fair.

## References

- [Python `hmac` module](https://docs.python.org/3/library/hmac.html)
- [OWASP Cheat Sheet: Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Apple Wallet developer documentation](https://developer.apple.com/wallet/)
- [Google Wallet API documentation](https://developers.google.com/wallet)
