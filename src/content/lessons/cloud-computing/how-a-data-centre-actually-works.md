---
title: "How a Data Centre Actually Works"
slug: how-a-data-centre-actually-works
track: cloud-computing
day: 3
description: "Inside a cloud data centre: racks and servers, redundant power and generators, cooling, networking and physical security, and how they keep the cloud running 24/7."
keywords: [how does a data center work, inside a data center, data centre explained, cloud data center, server rack]
updated: 2026-12-27
faq:
  - q: "What is inside a data centre?"
    a: "Rows of racks full of servers, storage and network switches, plus power systems (utility feeds, UPS batteries and generators), cooling systems and strict physical security."
  - q: "What is PUE?"
    a: "Power Usage Effectiveness, the total power a facility uses divided by the power that reaches the IT equipment. 1.0 would be perfect; large modern cloud data centres report figures around 1.1."
  - q: "What is an availability zone?"
    a: "One or more data centres in a region with independent power, cooling and networking, close enough to other zones for fast links but far enough apart that one failure does not take them all down."
---

When you "launch a server in the cloud," a real machine starts working in a real building. Here's what's inside.

## Racks and servers

A data centre is a huge hall of **racks**: tall metal frames, usually 42 "units" high. Each rack holds:

- **Servers**: computers with many CPU cores and lots of RAM, but no screen or keyboard.
- **Storage**: servers packed with SSDs and hard drives.
- **A top-of-rack switch** connecting every server in the rack to the network.

Large cloud regions contain **hundreds of thousands** of servers.

## Power: never allowed to stop

1. **Two utility feeds** from the grid, ideally from different substations.
2. **UPS** (uninterruptible power supply) batteries take over instantly if the grid fails.
3. **Diesel or gas generators** start within seconds and run for days.
4. **Dual power supplies** in each server, fed by two separate power paths (often called A and B).

## Cooling: removing heat

Servers turn electricity into heat. Racks are arranged in **hot aisles and cold aisles**: cold air goes in the front, hot air comes out the back and is captured. Systems use chillers, outside air or liquid cooling. Efficiency is measured with **PUE** (Power Usage Effectiveness): total facility power ÷ IT power. The closer to 1.0, the better.

## Networking

Each rack switch connects to bigger **spine** switches, and the data centre connects to the internet and to other data centres through multiple fibre links. Providers run private global fibre networks between regions.

## Physical security

Fences, guards, cameras, badge and biometric checks, mantraps (two-door entry rooms), and disk destruction when drives are retired. Customers never enter cloud data centres; this is part of the provider's side of the **shared responsibility model**.

## Regions and availability zones

Providers group data centres into **regions** (for example, Mumbai or Frankfurt). Inside a region are several **availability zones**, each with its own power, cooling and network. If one zone fails, your app can keep running in another.

| Layer | Fails how? | Protection |
| --- | --- | --- |
| Server | Hardware fault | Run more than one copy |
| Rack / power path | Switch or power loss | A/B power, spread across racks |
| Zone | Fire, flood, outage | Deploy across zones |
| Region | Large disaster | Backups or copies in another region |

## Common mistake

Running everything in **one zone** because it is simpler. A single zone outage then takes your app down. For anything important, use at least two zones.

## Practice task

Find the nearest cloud region to your city for AWS, Azure and Google Cloud, and note how many availability zones each has.
