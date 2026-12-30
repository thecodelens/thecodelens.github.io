---
title: "What Is Cloud Computing?"
slug: what-is-cloud-computing
track: cloud-computing
day: 1
description: "Cloud computing explained simply: renting computing power, storage and services over the internet, paying only for what you use, instead of buying and running your own servers."
keywords: [what is cloud computing, cloud computing explained, cloud computing for beginners, nist cloud definition, cloud computing definition]
updated: 2026-12-27
faq:
  - q: "What is cloud computing in simple words?"
    a: "Cloud computing means renting computers, storage and software from a provider over the internet, on demand, and paying only for what you use, instead of buying and running your own hardware."
  - q: "Is the cloud just someone else's computer?"
    a: "Partly. The servers are real computers in a provider's data centre, but the cloud adds self-service, instant scaling, pay-as-you-go billing and managed services on top, which a single rented computer does not give you."
  - q: "What are the 5 essential characteristics of cloud computing?"
    a: "According to NIST, on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service."
  - q: "Who are the biggest cloud providers?"
    a: "Amazon Web Services (AWS), Microsoft Azure and Google Cloud are the three largest public cloud providers."
---

People often say *"the cloud is just someone else's computer."* That's **half true**. The cloud does run on real computers in someone else's building, but the other half is what makes it powerful: you get those computers **on demand, in seconds, at any size, and you pay only for what you use**.

## A simple story: Mia's app

Mia builds a small web app and runs it on a PC under her desk.

- On a normal day it works fine.
- On Friday night, traffic jumps 10× and the PC freezes.
- A power cut takes the app offline.
- The disk fills up and she has to buy a new one, wait for delivery and install it.

Buying bigger servers "just in case" wastes money most of the time, and buying too few means the app crashes when it gets popular.

With cloud computing, Mia **rents** servers from a provider's data centre. When traffic spikes, she adds more servers in minutes. When it's quiet, she removes them and stops paying for them. Power, cooling, hardware failures and physical security become the provider's job.

## The official definition

The U.S. National Institute of Standards and Technology (NIST) defines cloud computing as a model for enabling convenient, on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned and released with minimal management effort.

NIST lists **5 essential characteristics**:

| Characteristic | What it means | Example |
| --- | --- | --- |
| On-demand self-service | You create resources yourself, no phone calls | Launch a server from a web console |
| Broad network access | Reach it over the internet from any device | Manage your app from a laptop or phone |
| Resource pooling | Many customers share the provider's hardware safely | Your VM runs next to other customers' VMs |
| Rapid elasticity | Scale up and down quickly | Add 10 servers for a sale, remove them after |
| Measured service | Usage is metered and billed | Pay per second of compute, per GB stored |

## An interview-ready answer

> **Cloud computing** is renting computing resources such as servers, storage, databases and software from a provider over the internet, on demand, with pay-as-you-go pricing, instead of buying and managing your own hardware.

## What you can rent in the cloud

- **Compute**: virtual machines, containers and serverless functions.
- **Storage**: disks, file shares and object storage for files of any size.
- **Databases**: managed SQL and NoSQL databases.
- **Networking**: private networks, load balancers, DNS and CDNs.
- **Higher-level services**: AI models, analytics, messaging, monitoring and more.

The three biggest providers, **AWS, Microsoft Azure and Google Cloud**, offer the same core ideas under different names. This course teaches the ideas first, then one full course for each provider.

## Common mistake: leaving things running

Cloud is pay-as-you-go, which also means **pay-while-it-runs**. Beginners often launch a server for a test, forget it, and get a surprise bill. Always:

1. Set a **budget alert** on day one.
2. **Delete** resources when you finish a lab.
3. Prefer free-tier sizes while learning.

## Practice task

Write down five apps you used today. For each one, guess whether it runs in the cloud, and why.
