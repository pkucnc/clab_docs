---
title: Volumes & Storage Classes
---

# Volumes & Storage Classes

All system disks and data disks on CLab are backed by persistent Cinder block volumes, stored independently from compute hosts.

## Storage Classes

Two public storage classes are available to personal projects:

| Storage Class | Backing Media             | Default Quota | Recommended Workload                              |
| ------------- | ------------------------- | ------------- | ------------------------------------------------- |
| **SSD**       | All-flash SAN / ZFS array | `100 GiB`     | System disks, databases, builds, random IOPS      |
| **HDD**       | Distributed Ceph HDD pool | `200 GiB`     | Large datasets, archives, sequential data volumes |

::: tip Capacity Planning
Default total storage quota is `300 GiB` (`100 GiB` SSD + `200 GiB` HDD, up to `10` volumes). Use **SSD** for OS root disks and active source trees, and attach an **HDD** data volume for large datasets or model weights.
:::

## Managing Volumes

Open **Storage → Volumes** to inspect volume states (`in-use` = attached, `available` = unattached), storage classes, and sizes.

![Volumes Page](../../assets/en/volumes.png)

### Create a Volume

Click **+ Create Volume**, specify a name, storage class (`SSD` or `HDD`), and size (GiB) to provision a blank data disk.

### Attach & Detach

- To attach an `available` volume, open the target instance's **Details → Volumes** tab and click **Attach**.
- Before detaching a data volume, run `sudo umount <mountpoint>` inside the VM first to avoid filesystem corruption.

### Online Extend

Click the **Extend** icon on a volume row and enter a larger size (GiB; volumes can only grow, not shrink).

After extending the volume in the console, expand the partition and filesystem inside Linux — see [Advanced Storage: Growing Partitions After Extend](/en/storage/advanced#growing-partitions-after-volume-extend).

### Change Storage Class (Retype)

Click **Change Class** to migrate a volume between `SSD` and `HDD` (ensure you have sufficient quota in the target class).

### Delete a Volume

Only `available` (unattached) volumes can be deleted. Deletion requires typing the volume name to confirm and is permanent.
