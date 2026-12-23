---
title: Volumes and Storage Classes
---

# Volumes and Storage Classes

All system disks and data disks on CLab are persistent volumes stored independently from compute hosts.

## Storage Classes

Personal projects have access to two public storage classes, with a default total quota of 300 GiB across up to 10 volumes:

| Storage Class | Default Quota | Recommended Use                         |
| ------------- | ------------- | --------------------------------------- |
| SSD           | 100 GiB       | System disks, source code, databases    |
| HDD           | 200 GiB       | Large datasets, model weights, archives |

## Manage Volumes

Open **Storage → Volumes** to view volume status (`in-use` for attached, `available` for unattached), attached instance and device path, class, and size.

![Volumes Page](../../assets/en/volumes.png)

- **Create Volume**: Click **+ Create Volume**, choose SSD or HDD, and set size in GiB.
- **Attach and Detach**: Attach `available` disks from the target instance's **Volumes** card on its **Details** page. Before detaching, run `sudo umount <mountpoint>` inside Linux first.
- **Extend**: Click the **Extend** icon from either **Storage → Volumes** or an instance's **Volumes** card and enter a larger size in GiB. Volumes can only grow; extending an attached disk shows a copyable in-guest command, with full instructions in [Boot and Data Disks](/en/storage/advanced#grow-partitions-after-extend).
- **Change Class**: Click **Change Class** to switch between SSD and HDD if the target class has enough remaining quota.
- **Delete**: Only unattached volumes can be deleted. Deletion requires typing the volume name and is permanent.
