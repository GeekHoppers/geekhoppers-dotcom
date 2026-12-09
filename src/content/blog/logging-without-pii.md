---
title: Logs that contain people become liabilities
description: Correlation IDs beat dumping request bodies. Scrub PII, set retention, and control access — observability should not become a second database of secrets.
category: Security
date: 2026-07-07
updated: 2026-07-07
readTime: 12 min read
author: Geek Hoppers Studio
cover: /assets/blog/logging-without-pii/cover.jpg
coverAlt: "Illustration of an application server writing logs that pass through a redaction shield, so stored logs contain no personal data"
---

Debug culture loves verbosity: log the payload, log the headers, log the user.

Then a support export leaves the company, a contractor has broad log access, and you discover you stored passwords, tokens, and health data in plain text "just for a week" three years ago.

Logs are production data. Treat them with **minimization, retention, and access control**.

![Illustration of an application server writing logs that pass through a redaction shield, so stored logs contain no personal data](/assets/blog/logging-without-pii/cover.jpg)

*Seal what must not travel. Identify what must.*

## Practical rules

![Safe logging diagram](/assets/blog/logging-without-pii/diagram.svg)

1. Prefer **correlation IDs** over full bodies
2. Redact emails, phones, tokens, cookies, and auth headers
3. Never log passwords or raw payment data — ever
4. Sample high-volume debug logs
5. Separate security audit logs with stricter access
6. Define retention (for example 30/90 days) and enforce deletion
7. Encrypt at rest; SSO and least privilege on log platforms

## Forms, chat, and support tools

Lead forms and chat transcripts are especially dangerous. Store them in the system of record under policy — not in elastic "for debugging" indexes with wide read access.

## Incident response

If debugging requires the full POST body, redesign the application to mark safe debug fields explicitly. Convenience logging is how privacy incidents are born quietly — often without malice.

## Closing

Observability should reduce time-to-fix, not create a shadow CRM of personal data. Scrub by default. Expand only with purpose and review.

---

*Need a logging and retention pass? [Start a project inquiry](/contact/?lane=digital-engineering#project-inquiry) with your log stack and retention settings.*


## Field allowlists

Prefer allowlisting fields to log over blocklisting. Blocklists always miss the new `user_email_2` field someone added Friday.

## Developer experience

Provide a local debug mode that can show more detail on developer machines only. Production configs stay strict. Document how to request temporary elevated logging with auto-expiry.

## Compliance overlap

Logs can be personal data under GDPR-style regimes. Retention and access then become compliance controls, not only ops preferences. Align with privacy counsel on retention schedules.

## Examples of unsafe log lines

- `Login failed for user john@acme.com password=...`
- `POST /contact body={"phone":"+1...","message":"..."}`
- `Authorization: Bearer eyJ...`

Safe alternatives:

- `Login failed user_id=hash:ab12 reason=invalid_password request_id=...`
- `POST /contact accepted request_id=... fields=name,email,phone,message`
- `auth_header=redacted`

Train the team with a short "bad logs" gallery.

## SIEM and exports

Any bulk export of logs is a data processing event. Gate exports, watermark, and prefer time-boxed access over permanent dump permissions.

## Retention by class

| Class | Example retention |
| --- | --- |
| Debug application logs | 7–14 days |
| Info request logs | 30 days |
| Security audit | 180+ days (policy-driven) |
| Access logs at edge | per security policy |

Shorter is safer when legally allowed. Longer requires stronger access control.

## Redaction libraries

Centralize redaction in one module used by all services. Do not reimplement regexes per repo — someone will forget a field.

