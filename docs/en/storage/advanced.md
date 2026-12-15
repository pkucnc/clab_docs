---
title: Boot and Data Disks
---

# Boot and Data Disks

## Format and Mount a Data Disk

After attaching a blank volume to your instance, format and mount it inside Linux.

### Identify the Device

Run `lsblk` inside the VM. The system disk is typically `/dev/sda` and the first extra data disk is `/dev/sdb`:

```bash
lsblk
```

### Format the Filesystem

::: danger Warning
Formatting erases all existing data on the target device. Verify the device name before running `mkfs`.
:::

```bash
sudo mkfs.ext4 /dev/sdb
```

### Mount and Persist Across Reboots

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data
```

Add the UUID to `/etc/fstab` with `nofail` so detaching the disk later does not block boot:

```bash
UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## Grow Partitions After Extend

After extending a volume in the console, expand the partition and filesystem inside Linux.

### Partitioned System Disk

Check the root partition number and filesystem type with `lsblk` and `df -hT`, then run:

```bash
# Install growpart if missing (cloud-guest-utils on Debian/Ubuntu, cloud-utils-growpart on Rocky/Fedora)
# Replace 1 with the partition number shown by lsblk
sudo growpart /dev/sda 1

# ext4
sudo resize2fs /dev/sda1

# XFS
sudo xfs_growfs /

# Btrfs
sudo btrfs filesystem resize max /
```

### Unpartitioned Raw Data Disk

```bash
sudo resize2fs /dev/sdb
```

## Launch from an Existing Bootable Disk

If you unchecked **Delete with instance** on your system disk when creating a VM, deleting the VM keeps the bootable volume in **Storage → Volumes**. To recreate the VM with a new flavor:

1. Delete the old VM and wait until the root volume becomes `available`.
2. Open **Create Instance** and switch **Boot Source** in Step 1 to **Bootable Disk**.
3. Pick the preserved root volume and the new flavor, then finish the wizard.
