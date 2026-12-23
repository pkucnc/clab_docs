---
title: Volumes and Storage Classes
---

# Volumes and Storage Classes

## Storage Classes

Default personal project quota allows up to 10 volumes across two storage classes:

| Class | Default Quota | Typical Use                                  |
| ----- | ------------- | -------------------------------------------- |
| SSD   | 100 GiB       | Root disks, code, databases, and compilation |
| HDD   | 200 GiB       | Large datasets, model weights, and archives  |

## Manage Volumes

Go to **Storage → Volumes** to view status, attachments, class, and size. Click any row to open the volume detail page:

![Volumes List](../../assets/en/volumes.png)

![Volume Detail](../../assets/en/volume-detail.png)

- **Create**: Click **+ Create Volume** and choose class and size (remaining per-class quota is shown inline).
- **Attach / Detach**: Attach or detach data disks on the volume detail page or under **Storage** on the instance detail page. Run `sudo umount <mountpoint>` inside the OS before detaching.
- **Extend**: Click **Extend** and enter a larger size. For attached volumes, the dialog provides copyable in-guest resize commands; see [Boot and Data Disks](/en/storage/advanced#grow-partitions-and-filesystems-after-extending).
- **Retype**: Click **Retype** to convert between `SSD` and `HDD`.
- **Rename / Delete**: Double-click the name on the volume detail page to rename. Unattached volumes can be deleted after typing the volume name.
