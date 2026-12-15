---
title: Volume Backups & Restore
---

# Volume Backups & Restore

Before major OS upgrades, risky edits, or milestone experiments, use **Volume Backups** to protect your important `SSD` data.

::: warning Volume Snapshots Disabled
Volume **Snapshots** are disabled platform-wide on CLab (quota is `0`). Use **Backups** instead to protect your volumes.
:::

## Backup Policy & Limits

- **Supported class**: Backups are enabled for **`SSD`** volumes.
- **Independent storage**: Backups are written to an external erasure-coded object/block storage pool (Sigstore), physically isolated from primary volume storage.
- **Quota**: Personal projects can keep up to **`10`** backups by default.
- **Online backups**: Thanks to `qemu-guest-agent` pre-installed on official images, `in-use` `SSD` volumes can be backed up online; for databases or maximum consistency, backing up during low I/O or while stopped is still recommended.

## Creating a Backup

1. Open **Storage → Volumes**.
2. Locate the `SSD` volume you want to back up and click the **Backup** icon in its row actions.
3. Enter a descriptive backup name and confirm.

The backup starts in `creating` status and transitions to `available` once complete.

## Viewing & Restoring Backups

Navigate to **Storage → Backups** to manage existing backups:

![Backups Page](../../assets/en/backups.png)

- **Restore**: Click **Restore** on a backup and select a target volume to restore into (**Warning: restoring overwrites all existing data on the target volume**).
- **Delete**: Remove outdated backups to free up your backup count quota.
