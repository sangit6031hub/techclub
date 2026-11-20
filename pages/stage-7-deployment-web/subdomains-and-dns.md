---
title: "Subdomains and DNS records"
keywords: subdomain, DNS, A record, CNAME, TXT, MX, TTL, propagation, www
summary: See how a name is split into parts, and which DNS records point a subdomain at a host.
---

# Subdomains and DNS records

**Status:** Stage 7, lesson 2.

## Learning objectives

- split a name into its parts (label, domain, top-level domain);
- tell apart the common DNS record types; and
- create a subdomain that points at a hosted site.

## Prerequisites

- Finished [Domains and how to register one]({{ "/pages/stage-7-deployment-web/domains-and-registration.html" | relative_url }}).

## Concept explanation

Read a name from right to left:

```text
  school.community.example.org
  └─┬─┘ └───┬────┘ └───┬────┘└┬┘
 subdomain  (labels)  domain  TLD
```

- The **top-level domain (TLD)** is `.org`.
- The **domain** is `example.org`, which you register.
- A **subdomain** such as `school.example.org` is a name you create under your domain. You do not register it separately.
- `www` is a common subdomain. Hosts often treat `www.example.org` and `example.org` as two names, so one usually redirects to the other.

**DNS records** tell the world where to send traffic:

| Record | Points a name to | Typical use |
|---|---|---|
| A | An IPv4 address | Root domain on a server you control |
| AAAA | An IPv6 address | Same, for IPv6 |
| CNAME | Another name | `www` or a subdomain pointing at a host such as `user.github.io` |
| TXT | Free text | Proof of ownership, email security settings |
| MX | A mail server | Email for the domain |

**TTL** (time to live) is how long resolvers cache a record. After a change, old answers can linger until the TTL expires; this is called **propagation**. Lower the TTL a day before a planned move.

Rule of thumb: a **CNAME cannot sit on the bare root** (`example.org`) in standard DNS. Use A/AAAA records there, or a provider's ALIAS/ANAME feature if it offers one.

## Small hands-on example

Ask the DNS what a name points to:

```bash
dig +short CNAME www.example.org
dig +short A example.org
```

```text
your-user.github.io.
192.0.2.10
```

The first line is the target of the `www` CNAME; the second is the IP address of the root `A` record (`192.0.2.10` is a documentation address). If a command prints nothing, that record does not exist yet. Use these outputs to check your records after a change.

## Steps to create a subdomain for a static site

1. Open your DNS panel at your registrar or DNS provider.
2. Add a `CNAME` record: name `school`, value `your-user.github.io.` (end with a dot if the panel asks).
3. Wait for propagation; check with `dig +short CNAME school.example.org`.
4. Add the same custom domain in the hosting settings, and turn on HTTPS.

## Common mistakes

- Typing the value with `https://` in it. DNS values are names, not URLs.
- Creating a CNAME on the root domain and wondering why email or the root stopped working.
- Forgetting that a record change can take hours to reach every resolver.

## Checkpoint

Given `portal.school.example.org`, name the TLD, the domain, and the subdomain labels, and say which record type you would use to point it at a hosted service.

## Responsible-use note

Keep DNS logins protected with two-factor authentication. Someone who controls DNS can redirect your whole site, including login pages.

## References

- [IANA: Root zone database of top-level domains](https://www.iana.org/domains/root/db)
- [Cloudflare Learning: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/)
