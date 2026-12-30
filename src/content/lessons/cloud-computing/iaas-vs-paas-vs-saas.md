---
title: "IaaS vs PaaS vs SaaS"
slug: iaas-vs-paas-vs-saas
track: cloud-computing
day: 5
description: "The three cloud service models explained with examples: Infrastructure as a Service, Platform as a Service and Software as a Service, and who manages what in each."
keywords: [iaas vs paas vs saas, cloud service models, what is iaas, what is paas, what is saas, iaas paas saas examples]
updated: 2026-12-27
faq:
  - q: "What is the difference between IaaS, PaaS and SaaS?"
    a: "With IaaS you rent infrastructure such as virtual machines and manage the operating system and app yourself. With PaaS you only deploy your code and the provider runs the platform. With SaaS you simply use finished software in a browser."
  - q: "Is Gmail IaaS, PaaS or SaaS?"
    a: "SaaS. You use the finished application and Google manages everything underneath it."
  - q: "Which service model gives the most control?"
    a: "IaaS gives the most control and the most responsibility. SaaS gives the least control and the least work."
---

Cloud services come in three main models. The difference is **how much the provider manages for you**.

## The pizza analogy

- **On-premises**: make pizza at home. You buy everything and do all the work.
- **IaaS**: rent a kitchen. The oven and space are provided; you bring ingredients and cook.
- **PaaS**: take-and-bake. The pizza is prepared; you just bake and serve it.
- **SaaS**: dine out. You just eat.

## Who manages what

| Layer | On-premises | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Data and access | You | You | You | You |
| Application | You | You | You | Provider |
| Runtime and middleware | You | You | Provider | Provider |
| Operating system | You | You | Provider | Provider |
| Virtualization | You | Provider | Provider | Provider |
| Servers, storage, network | You | Provider | Provider | Provider |
| Data centre | You | Provider | Provider | Provider |

Notice that **your data and who can access it are always your job**, even with SaaS.

## Infrastructure as a Service (IaaS)

You rent virtual machines, disks and networks, and you manage the OS, patches and software.

- Examples: Amazon EC2, Azure Virtual Machines, Google Compute Engine.
- Best when you need full control or are moving existing servers to the cloud.

## Platform as a Service (PaaS)

You deploy code; the provider runs the servers, OS, runtime and scaling.

- Examples: AWS Elastic Beanstalk, Azure App Service, Google App Engine, Heroku.
- Best when you want to focus on the app, not servers.

## Software as a Service (SaaS)

You use a complete application over the internet, usually by subscription.

- Examples: Gmail, Microsoft 365, Zoom, Salesforce, Slack.

## Beyond the big three

You'll also hear **FaaS** (functions as a service, such as AWS Lambda), **CaaS** (containers as a service) and **DBaaS** (managed databases). They sit between IaaS and SaaS.

## Common mistake

Picking IaaS for everything because it feels familiar. Every VM you run is a VM you must patch, secure and monitor. If a managed service (PaaS) fits, it usually saves time and reduces risk.

## Practice task

Classify these as IaaS, PaaS or SaaS: Google Drive, an EC2 instance, Azure App Service, Canva, Google Compute Engine, Heroku.
