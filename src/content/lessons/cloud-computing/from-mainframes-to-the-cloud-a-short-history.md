---
title: "From Mainframes to the Cloud: A Short History"
slug: from-mainframes-to-the-cloud-a-short-history
track: cloud-computing
day: 2
description: "How computing moved from room-sized mainframes to company server rooms, shared data centres, virtualization and finally the public cloud, and why each step happened."
keywords: [history of cloud computing, mainframe to cloud, evolution of cloud computing, when did cloud computing start]
updated: 2026-12-27
faq:
  - q: "When did cloud computing start?"
    a: "The ideas go back to time-sharing on 1960s mainframes, but the modern public cloud began in 2006 when Amazon Web Services launched S3 storage and EC2 virtual servers."
  - q: "Why did companies move to the cloud?"
    a: "To stop buying hardware up front, to scale quickly, to pay only for what they use and to hand over power, cooling and hardware maintenance to a provider."
  - q: "What technology made the cloud possible?"
    a: "Fast internet connections, cheap commodity servers and, above all, virtualization, which lets one physical server safely run many isolated virtual machines."
---

The cloud didn't appear overnight. It is the result of 60 years of people trying to get **more computing for less money and less effort**.

## 1. The mainframe era (1950s–1970s)

Early computers filled whole rooms and cost millions. A company or university had **one** mainframe, and many users shared it from terminals. This **time-sharing** is the first big cloud idea: one powerful machine, many users, each paying for their share.

## 2. Personal computers and server rooms (1980s–1990s)

Computers became cheap enough for every desk. Businesses bought their own **servers** and put them in a back room for email, files and websites. That brought problems:

- Paying for hardware **up front** (capital expense, or CapEx).
- Guessing future capacity: too small and the site crashes, too big and money is wasted.
- Needing staff for power, cooling, backups and repairs.

## 3. Data centres and hosting (late 1990s–2000s)

Companies started renting space in professional **data centres** with redundant power, cooling and internet links. Hosting companies rented out whole physical servers by the month. Better, but you still waited days for a new machine, and you rented a full server even if you used 10% of it.

## 4. Virtualization (2000s)

**Virtualization** lets one physical server run many isolated **virtual machines** (VMs). Suddenly a server sitting at 10% use could host ten workloads. VMs can be created, copied and deleted with software, in minutes, which made self-service possible.

## 5. The public cloud (2006 onwards)

- **2006:** Amazon Web Services launches S3 (storage) and EC2 (virtual servers), sold by the hour.
- **2008:** Google App Engine launches.
- **2010:** Microsoft Azure becomes generally available.

The big change was the **business model**: pay-as-you-go operating expense (OpEx) instead of buying hardware, plus APIs so software could create infrastructure automatically.

## 6. Today: managed services, containers and serverless

Cloud providers now run hundreds of managed services: databases, AI, analytics, containers with Kubernetes, and **serverless** functions where you upload code and never see a server at all.

| Era | You own | You pay |
| --- | --- | --- |
| Server room | Everything | Up front |
| Hosting | Your software | Monthly per server |
| Public cloud | Your app and data | Per second / per request |

## Common mistake

Thinking the cloud means "no servers." Servers still exist; you just don't buy, rack or repair them. You still choose sizes, regions and security settings, and that is what this course teaches.

## Practice task

Ask someone who worked in IT before 2010 how long it took to get a new server. Compare it with launching one in the cloud.
