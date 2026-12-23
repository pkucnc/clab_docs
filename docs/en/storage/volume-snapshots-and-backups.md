---
title: Backups and Restore
---

# Backups and Restore

Create volume backups before major upgrades or risky configuration changes.

::: warning Volume Snapshots Disabled
Volume snapshots are disabled on CLab (quota is 0). Use backups to protect important data.
:::

## Backup Policy

- Backups are supported for **SSD** volumes and stored independently from primary disks.
- Personal projects can keep up to 10 backups by default.
- In-use SSD volumes can be backed up online; for databases or heavy writes, backing up while stopped or idle gives better consistency.

## Create a Backup

1. Open **Storage → Volumes**.
2. Click the **Backup** icon on the target SSD volume.
3. Enter a backup name and confirm. Wait until status changes from `creating` to `available`.

## Restore and Delete Backups

Open **Storage → Backups** to view existing backups:

![Backups Page](../../assets/en/backups.png)

- **Restore**: Click **Restore**, enter an optional name for the new volume (auto-generated if left blank), and confirm. Restoring creates a new volume from the backup and does not overwrite existing disks.
- **Delete**: Remove old backups when no longer needed (requires typing the backup name to confirm) to free backup quota.
