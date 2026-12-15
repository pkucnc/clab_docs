---
title: 进阶用法（启动盘与数据盘）
---

# 进阶用法（启动盘与数据盘）

## 格式化并挂载新数据盘

在控制台创建空白数据盘并挂载到云主机后，还需要在 Linux 系统内部进行格式化与挂载才能使用。

### 1. 确认新硬盘设备名

连接云主机后运行 `lsblk`，通常系统盘为 `/dev/sda`，第一块额外数据盘为 `/dev/sdb`（请以实际未挂载的容量为准）：

```bash
lsblk
```

### 2. 格式化文件系统（仅首次使用）

::: danger 警告
格式化会清空目标盘上的全部数据！请务必确认设备名（例如 `/dev/sdb`）不是已有数据的硬盘。
:::

```bash
sudo mkfs.ext4 /dev/sdb
```

### 3. 挂载并配置开机自动挂载

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data
```

查看该磁盘的 UUID，并写入 `/etc/fstab`（建议加上 `nofail` 参数，避免日后卸载数据盘时影响系统启动）：

```bash
UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## 扩容云硬盘后在系统内扩展分区

在控制台对云硬盘执行 **扩容** 后，Linux 内核会识别到新的磁盘容量，但分区和文件系统需要手动扩展。

### 系统盘（带分区，如 `/dev/sda1` 或 `/dev/sda2`）

先通过 `lsblk` 与 `df -hT` 确认根分区编号与文件系统类型（`ext4` / `xfs` / `btrfs`），然后扩展分区与文件系统：

```bash
# 安装 growpart（Debian/Ubuntu 使用 cloud-guest-utils，Rocky/Fedora 使用 cloud-utils-growpart）
# 扩展第 1 个分区示例（请替换为 lsblk 中的实际分区号）
sudo growpart /dev/sda 1

# ext4 文件系统：
sudo resize2fs /dev/sda1

# XFS 文件系统（如 Rocky Linux）：
sudo xfs_growfs /

# Btrfs 文件系统（如 Fedora）：
sudo btrfs filesystem resize max /
```

### 整盘格式化的裸数据盘（无分区，如 `/dev/sdb`）

```bash
sudo resize2fs /dev/sdb
```

## 从已有启动盘创建云主机

如果创建实例时**未勾选**系统盘的 **随实例删除**，删除实例后原系统盘会保留在 **存储 → 云硬盘** 列表中（带有可启动属性）。

当您需要更换实例规格或重新部署实例时：

1. 先删除旧实例（确保系统盘状态回到 `available`）；
2. 点击 **创建云主机**，在 **1. 计算与存储 → 启动源** 右上角切换为 **启动盘**；
3. 选择保留的原系统盘与新的目标规格，完成创建即可保留原有系统与数据。
