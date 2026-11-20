---
title: "Domains and how to register one"
keywords: domain name, registrar, registry, WHOIS, renewal, DNS, domain registration
summary: Understand what a domain name is, who controls it, and how to register and renew one safely.
---

# Domains and how to register one

**Status:** Stage 7, lesson 1.

## Learning objectives

- explain the difference between a domain name and a website;
- describe the roles of a registry, a registrar, and the DNS; and
- register, renew, and protect a domain.

## Prerequisites

- An email address you can keep for many years.
- A payment method for the yearly fee.

## Concept explanation

A **domain name** such as `example.org` is a human-readable name. Computers find the server behind a name through the **Domain Name System (DNS)**, which works like a phone book.

- The **registry** manages all names under one ending (for example, `.org` or `.in`).
- A **registrar** sells names to you on behalf of the registry.
- You **register** a name for a fixed period and must **renew** it. If you forget, you can lose it.
- **WHOIS** or **RDAP** lookups show who holds a name. Many registrars hide personal details by default; a community project can use an organisation or role contact.

Choosing a name: short, easy to spell, and not confusing with an existing brand. Avoid implying an official status you do not have, such as a government or a well-known school, unless you are that organisation.

## Small hands-on example

Check whether a name is free and see its current registration, from a terminal:

```bash
whois example.org | head -20
```

```text
Domain Name: EXAMPLE.ORG
Registrar: ...
Expiry Date: ...
```

Output differs by name and by registry. Some ending types or privacy settings hide fields.

## Steps to register

1. Pick two or three names and check availability with a registrar's search.
2. Choose a registrar that shows the renewal price, not only the first-year price.
3. Create an account with a strong password and **two-factor authentication**.
4. Enable **auto-renew** and **registrar lock** (protects against unauthorised transfer).
5. Keep a written record: registrar name, expiry date, and the email used for renewal notices.

## Common mistakes

- Letting the renewal lapse because the notice went to an old inbox.
- Using a personal account for a shared community domain. Use a role account that more than one trusted person can access.
- Believing a domain purchase includes hosting. It does not; you still need a host and DNS records.

## Checkpoint

Write a one-page note that gives: the name, the registrar, the expiry date, who can manage it, and what happens if the person who manages it leaves.

## Responsible-use note

Do not register names that imitate a real school, company, or person. Check the name's rights before you use it publicly.

## References

- [ICANN Lookup: check registration and registrar details](https://lookup.icann.org/)
- [ICANN](https://www.icann.org/)
