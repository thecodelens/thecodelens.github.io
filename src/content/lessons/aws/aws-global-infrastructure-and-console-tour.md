---
title: "AWS Global Infrastructure & Console Tour"
slug: aws-global-infrastructure-and-console-tour
track: aws
day: 61
description: "How AWS is organised worldwide (regions, availability zones, edge locations and local zones), how to choose a region, and a guided tour of the AWS Management Console."
keywords: [aws global infrastructure, aws regions, aws availability zones, aws edge locations, aws console tour, aws tutorial]
updated: 2026-12-27
faq:
  - q: "What is an AWS region?"
    a: "A geographic area, such as Mumbai (ap-south-1) or Frankfurt (eu-central-1), containing several isolated availability zones. Most AWS resources live in one region you choose."
  - q: "How many availability zones does an AWS region have?"
    a: "AWS regions are designed with at least three availability zones each, apart from a few older or special regions."
  - q: "How do I choose an AWS region?"
    a: "Consider latency to your users, data residency laws, which services are available in the region, and price, which differs between regions."
---

AWS runs one of the largest computer networks on Earth. Before launching anything, you need to know **where** it will run.

## Regions

A **region** is a separate geographic area such as `us-east-1` (N. Virginia), `eu-central-1` (Frankfurt) or `ap-south-1` (Mumbai). AWS operates more than 30 regions. Each region is isolated from the others, so a problem in one doesn't spread.

## Availability zones (AZs)

Each region contains several **availability zones**, for example `ap-south-1a`, `ap-south-1b` and `ap-south-1c`. An AZ is one or more data centres with independent power, cooling and networking, connected to the other AZs by fast private fibre. Spread your app across at least two AZs to survive a data-centre failure.

## Edge locations

**Edge locations** are hundreds of smaller sites around the world used by **CloudFront** (the CDN) and **Route 53** (DNS) to serve content close to users. **Local Zones** and **Wavelength Zones** bring compute even closer to big cities and 5G networks.

## Choosing a region

| Question | Why it matters |
| --- | --- |
| Where are my users? | Closer region = lower latency |
| Are there data laws? | Some data must stay in a country |
| Is the service available? | New services reach some regions first |
| What does it cost? | Prices differ between regions |

## Global, regional and zonal services

- **Global**: IAM, Route 53, CloudFront.
- **Regional**: S3 buckets, Lambda functions, DynamoDB tables.
- **Zonal**: EC2 instances and EBS volumes live in one AZ.

## Console tour

1. Sign in at the AWS Management Console.
2. The **region selector** (top right) controls where new resources go. If a resource "disappears," check the region first.
3. Use the **search bar** to open services (try `EC2`, `S3`, `Billing`).
4. **CloudShell** (the terminal icon) opens a free browser shell with the AWS CLI already set up.

```bash
aws ec2 describe-regions --query "Regions[].RegionName" --output table
aws ec2 describe-availability-zones --region ap-south-1 --query "AvailabilityZones[].ZoneName"
```

## Common mistake

Creating resources in the wrong region and forgetting them. They keep costing money while hidden from your usual view. The **Billing** console and **Cost Explorer** show charges across all regions.

## Practice task

Pick the region closest to you. Write down its code, the number of AZs it has, and one AWS service that is not available there yet.
