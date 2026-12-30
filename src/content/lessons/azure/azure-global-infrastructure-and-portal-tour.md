---
title: "Azure Global Infrastructure & Portal Tour"
slug: azure-global-infrastructure-and-portal-tour
track: azure
day: 121
description: "How Microsoft Azure is organised worldwide (geographies, regions, region pairs and availability zones) and a guided tour of the Azure portal and Cloud Shell."
keywords: [azure global infrastructure, azure regions, azure region pairs, azure availability zones, azure portal tour, azure tutorial]
updated: 2026-12-27
faq:
  - q: "What is an Azure region pair?"
    a: "Two regions in the same geography that Azure pairs for disaster recovery. Platform updates are rolled out to one region of a pair at a time, and some services replicate data to the paired region."
  - q: "Do all Azure regions have availability zones?"
    a: "No. Many regions support availability zones, but not all. Check the region's details before you design for zone redundancy."
  - q: "What is a resource group?"
    a: "A logical container for related Azure resources, such as an app's VM, database and network, so you can manage, secure and delete them together."
---

Microsoft Azure has more regions than any other cloud provider. Here's how it fits together.

## Geographies, regions and pairs

- A **geography** is a market such as Europe, India or the United States, usually matching data-residency boundaries.
- A **region** is a set of data centres, for example `westeurope`, `centralindia` or `eastus`. Azure operates 60+ regions.
- Many regions have a **region pair** in the same geography, for example East US ↔ West US. Azure updates one region of a pair at a time and prioritises recovering one region of each pair in a large outage.

## Availability zones

In supported regions, Azure has at least three **availability zones**: physically separate locations with their own power, cooling and networking. You can deploy:

- **Zonal** resources pinned to one zone (for example, a VM in zone 1);
- **Zone-redundant** resources that Azure spreads across zones (for example, zone-redundant storage).

## The management hierarchy

Azure organises everything you create in four levels:

1. **Management groups**: for large organisations.
2. **Subscriptions**: billing and access boundaries.
3. **Resource groups**: containers for related resources.
4. **Resources**: VMs, databases, storage accounts and so on.

## Portal tour

1. Sign in to the Azure portal.
2. Use the top **search bar** for services, resources and docs.
3. **Create a resource** opens the marketplace of services.
4. **Cost Management + Billing** shows spending and budgets.
5. The **Cloud Shell** button opens Bash or PowerShell with the Azure CLI ready.

```bash
az account list-locations --query "[].{name:name, display:displayName}" -o table
az group create --name rg-codelens-demo --location centralindia
```

## Common mistake

Scattering resources across random resource groups. Keep each project in its own resource group; deleting the group then cleans up everything inside it in one step.

## Practice task

Find the Azure region closest to you, check whether it supports availability zones, and find its paired region.
