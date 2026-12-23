---
title: Boot and Data Disks
---

# Boot and Data Disks

## Format and Mount a New Data Disk

After attaching a blank data volume to an instance:

1. Check the device name (root disk is typically `/dev/sda`, first data disk `/dev/sdb`; verify with `lsblk`):

```bash
lsblk
```

2. Format the disk (erases all data on the target device):

```bash
sudo mkfs.ext4 /dev/sdb
```

3. Mount and add to `/etc/fstab` for boot persistence:

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data

UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## Grow Partitions and Filesystems After Extending

### Official Images (Online Root Disk)

```bash
sudo cloud-init single --name growpart --frequency always && sudo cloud-init single --name resizefs --frequency always && df -h /
```

### Manual Resize (Partitioned Disk)

Confirm the partition number and filesystem type with `lsblk` and `df -hT`, then run (replace `1` with the actual partition number):

```bash
sudo growpart /dev/sda 1

# ext4
sudo resize2fs /dev/sda1

# XFS
sudo xfs_growfs /

# Btrfs
sudo btrfs filesystem resize max /
```

### Whole-Disk Data Volume

```bash
sudo resize2fs /dev/sdb
```

## Launch From an Existing Bootable Volume

If a previous root disk was kept when deleting an instance (`available`), switch **Boot Source** to **Bootable Volume** in Step 1 of **Create Instance** and select that disk with your desired flavor.
