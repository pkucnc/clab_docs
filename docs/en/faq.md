---
title: FAQ
---

# Frequently Asked Questions

## How do I switch between the New UI and Legacy UI?

Click **Switch to Old UI** in the top bar of the new CLab Console to return to legacy Skyline, or click **Switch to New UI** in legacy Skyline's header to switch back. Both interfaces share the same login session and OpenStack backend — switching never disrupts running instances or data.

## Do I need to manually configure PKU mirrors or NTP on new VMs?

**No.** Current official CLab images (Debian 12/13/Sid, Ubuntu 22.04–26.10, Rocky Linux 8/9/10, and Arch Linux) come pre-configured with `mirrors.pku.edu.cn` and PKU campus NTP (`162.105.129.88` and `162.105.129.122`), so `apt` / `dnf` / `pacman` work at campus speed even without ITS login (Fedora keeps its upstream GeoIP metalink). See [Official & Custom Images](/en/getting-started/images).

## Why does SSH fail with `Permission denied (publickey)`?

Check these items in order:

1. **Username**: Use `debian` for Debian, `ubuntu` for Ubuntu, `rocky` for Rocky Linux, `arch` for Arch Linux, or `fedora` for Fedora (not `root`).
2. **Matching private key**: Make sure `~/.ssh/id_ed25519` (or `ssh -i /path/to/key`) matches the public key selected when launching the VM.
3. **Out-of-band recovery**: Click **Console** on the instance page to open the embedded noVNC console and inspect SSH settings directly.

## Why can't my VM reach GitHub, PyPI, or Docker Hub?

Like any other device on the PKU campus network, instances on `pku-new` / `pku` (or routed via an external router) can reach campus resources (`mirrors.pku.edu.cn`, NTP) immediately, but require [PKU ITS gateway authentication](/en/getting-started/introduction#authenticating-with-the-pku-gateway) for external internet access.

## My instance status changed to `SHELVED_OFFLOADED` — did I lose my data?

**No.** Idle instances may be automatically shelved to reclaim unused CPU/RAM capacity while keeping all disks intact. Go to **Compute → Instances** and click **Unshelve** to start your instance back up with all data preserved.

## Why can't I create Volume Snapshots?

Volume snapshots are disabled platform-wide (quota `0`). Please use **Storage → Volumes → Backup** on `SSD` volumes instead — see [Volume Backups & Restore](/en/storage/volume-snapshots-and-backups).

## Why does SSH Key management only allow importing public keys?

As a security best practice, private keys should never be generated on or transmitted through a web server. Generate your keypair locally with `ssh-keygen -t ed25519` and import only the `.pub` public key.

## What if the default project quota isn't enough?

Personal projects default to `4 vCPU / 4 GiB RAM / 100 GiB SSD / 200 GiB HDD / 1 Router / 1 Floating IP`. For course or research projects that require higher quotas, contact the LCPU operations team.
