---
title: Advanced Storage
---

# Advanced Storage

## Formatting & Mounting a New Data Disk

After creating a blank volume and attaching it to your VM, format and mount it inside Linux before storing files.

### 1. Identify the Block Device

Run `lsblk` inside the VM. Typically the system disk is `/dev/sda` and the first extra data disk is `/dev/sdb` (verify by size and empty mountpoint):

```bash
lsblk
```

### 2. Format the Filesystem (First Time Only)

::: danger Warning
Formatting erases all data on the target device. Double-check the device name (e.g., `/dev/sdb`) before running `mkfs`.
:::

```bash
sudo mkfs.ext4 /dev/sdb
```

### 3. Mount & Persist in `/etc/fstab`

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data
```

Add the disk's UUID to `/etc/fstab` with `nofail` so detaching the data disk later will never block booting:

```bash
UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## Growing Partitions After Volume Extend

After clicking **Extend** on a volume in CLab Console, expand the partition table and filesystem inside Linux.

### Partitioned System Disk (e.g., `/dev/sda1`)

Inspect your root partition number and filesystem type (`ext4`, `xfs`, or `btrfs`) with `lsblk` and `df -hT`:

```bash
# Install growpart if missing (cloud-guest-utils on Debian/Ubuntu, cloud-utils-growpart on Rocky/Fedora)
# Replace 1 with the actual partition number shown in lsblk
sudo growpart /dev/sda 1

# ext4:
sudo resize2fs /dev/sda1

# XFS (e.g., Rocky Linux):
sudo xfs_growfs /

# Btrfs (e.g., Fedora):
sudo btrfs filesystem resize max /
```

### Unpartitioned Raw Data Disk (e.g., `/dev/sdb`)

```bash
sudo resize2fs /dev/sdb
```

## Launching an Instance from an Existing Bootable Disk

If you **unchecked** **Delete with instance** on your system disk when creating a VM, deleting the VM preserves the bootable volume in **Storage → Volumes**.

To re-create the instance with a different flavor while keeping your OS and files intact:

1. Delete the old instance and wait until its root volume status becomes `available`.
2. Click **Create Instance**, then switch **Boot Source** in Step 1 from **Image** to **Bootable Disk**.
3. Pick your preserved bootable volume and the new flavor, then complete the wizard.
