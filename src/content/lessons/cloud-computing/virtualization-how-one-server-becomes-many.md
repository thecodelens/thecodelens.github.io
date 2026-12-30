---
title: "Virtualization: How One Server Becomes Many"
slug: virtualization-how-one-server-becomes-many
track: cloud-computing
day: 4
description: "How a hypervisor splits one physical server into many isolated virtual machines, the difference between type 1 and type 2 hypervisors, and why virtualization is the foundation of the cloud."
keywords: [what is virtualization, hypervisor explained, virtual machine, type 1 vs type 2 hypervisor, virtualization in cloud computing]
updated: 2026-12-27
faq:
  - q: "What is a hypervisor?"
    a: "Software that creates and runs virtual machines. It shares out a physical server's CPU, memory, storage and network between VMs and keeps them isolated from each other."
  - q: "What is the difference between type 1 and type 2 hypervisors?"
    a: "A type 1 (bare-metal) hypervisor runs directly on the hardware and is used in data centres, for example KVM, Hyper-V and VMware ESXi. A type 2 hypervisor runs as an app on a normal operating system, for example VirtualBox or VMware Workstation."
  - q: "Is a container a virtual machine?"
    a: "No. A VM includes a full guest operating system on virtual hardware. A container shares the host's kernel and only packages the app and its libraries, so it is lighter and starts faster."
---

A typical physical server used to sit at **10–15% utilisation**: one app per server, the rest of the power wasted. **Virtualization** fixes that by running many independent computers on one machine.

## The hypervisor

A **hypervisor** is a thin layer of software between the hardware and the virtual machines. It:

- gives each **virtual machine (VM)** its own virtual CPUs, RAM, disk and network card;
- keeps VMs **isolated**, so one crashing or misbehaving VM can't read or break another;
- lets VMs be **created, paused, copied, moved and deleted** with software.

Each VM runs its own **guest operating system** (Linux or Windows) and has no idea it shares hardware.

## Type 1 vs type 2

| | Type 1 (bare metal) | Type 2 (hosted) |
| --- | --- | --- |
| Runs on | Directly on hardware | On top of Windows, macOS or Linux |
| Examples | KVM, Microsoft Hyper-V, VMware ESXi, Xen | VirtualBox, VMware Workstation, Parallels |
| Used for | Data centres and clouds | Learning and testing on a laptop |

Cloud providers use type 1 hypervisors, often with custom hardware such as the AWS Nitro System, which moves networking and storage work onto dedicated cards.

## Why the cloud needs virtualization

1. **Speed**: a new VM boots in seconds, no new hardware.
2. **Efficiency**: many customers share each server, so costs drop.
3. **Self-service**: APIs can create VMs automatically.
4. **Flexibility**: choose exact sizes, for example 2 vCPUs and 4 GB RAM.

## Overcommitment

Because most VMs don't use 100% of their resources all the time, a hypervisor can promise more virtual resources than physically exist. This is efficient, but too much overcommit causes slowdowns. Cloud providers offer **dedicated hosts** when you need a server to yourself.

## Hands-on: run a VM on your computer

On Windows, WSL 2 runs a real Linux kernel inside a lightweight VM:

```bash
wsl --install -d Ubuntu
wsl -l -v
```

Or install **VirtualBox**, download an Ubuntu ISO and create a VM with 2 CPUs, 4 GB RAM and a 25 GB disk.

## Common mistake

Giving a VM all your laptop's RAM. The host then starts swapping and everything slows down. Leave at least half your RAM to the host while learning.

## Practice task

Inside a VM or WSL, run `nproc` and `free -h`. Compare the CPU and memory you see with your real computer.
