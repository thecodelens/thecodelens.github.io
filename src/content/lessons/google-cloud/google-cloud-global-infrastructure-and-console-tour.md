---
title: "Google Cloud Global Infrastructure & Console Tour"
slug: google-cloud-global-infrastructure-and-console-tour
track: google-cloud
day: 181
description: "How Google Cloud is organised worldwide (regions, zones and Google's private global network), how projects work, and a guided tour of the Google Cloud console and Cloud Shell."
keywords: [google cloud regions, gcp zones, google cloud infrastructure, gcp console tour, google cloud tutorial]
updated: 2026-12-27
faq:
  - q: "What is a zone in Google Cloud?"
    a: "A deployment area inside a region, such as asia-south1-a. Zonal resources like Compute Engine VMs and persistent disks live in one zone."
  - q: "Why is Google Cloud networking different?"
    a: "Google runs its own private global fibre network, including undersea cables, so traffic between regions often stays on Google's network. A VPC network in Google Cloud is global, with regional subnets."
  - q: "What is a Google Cloud project?"
    a: "The basic container for everything you create. Each project has its own resources, billing link, IAM permissions and enabled APIs."
---

Google Cloud runs on the same infrastructure as Search, YouTube and Gmail. Here's the map.

## Regions and zones

- A **region** is a geographic location such as `asia-south1` (Mumbai), `europe-west3` (Frankfurt) or `us-central1` (Iowa). Google Cloud has 40+ regions.
- Each region has (usually) three **zones**, for example `asia-south1-a`, `-b` and `-c`.
- Resources are **zonal** (VMs, disks), **regional** (regional buckets, Cloud Run services) or **global** (global load balancers, VPC networks, IAM).

## Google's private network

Google owns a huge private fibre network, including many undersea cables. Traffic between your users and your app can enter Google's network at a nearby **point of presence** and travel on Google's backbone instead of the public internet (the **Premium network tier**).

## Projects, folders and organisations

Everything you create belongs to a **project**. Projects can be grouped into **folders** under an **organisation** (your company's domain). Billing accounts pay for projects, and IAM permissions are inherited down the tree.

## Console tour

1. Open the Google Cloud console and pick a **project** in the top bar. Most "where did my resource go?" problems are the wrong project.
2. Use the **search bar** for products and resources.
3. **Billing** shows costs and budgets.
4. **Cloud Shell** (the terminal icon) gives you a free Linux VM in the browser with `gcloud` installed and 5 GB of persistent home storage.

```bash
gcloud config list
gcloud compute regions list --format="table(name, status)"
gcloud compute zones list --filter="region:asia-south1"
```

## Common mistake

Forgetting that APIs are off by default in a new project. If a command fails with "API not enabled," enable it, for example `gcloud services enable compute.googleapis.com`.

## Practice task

Create a new project, set it as your default with `gcloud config set project PROJECT_ID`, and list the zones in the region closest to you.
