---
title: 启动盘与数据盘
---

# 启动盘与数据盘

## 格式化并挂载新数据盘

在控制台创建空白数据盘并挂载到云主机后，需要在 Linux 系统内完成格式化与挂载。

### 确认设备名

连接云主机后运行 `lsblk`。系统盘通常为 `/dev/sda`，第一块附加数据盘通常为 `/dev/sdb`，请以实际容量和挂载状态为准：

```bash
lsblk
```

### 格式化文件系统

::: danger 警告
格式化会清空目标磁盘上的全部数据，执行前请务必核对设备名。
:::

```bash
sudo mkfs.ext4 /dev/sdb
```

### 挂载并设置开机自动挂载

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data
```

将磁盘 UUID 写入 `/etc/fstab`，并添加 `nofail` 参数，避免日后卸载数据盘影响开机：

```bash
UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## 扩容后扩展分区与文件系统

在控制台对云硬盘执行扩容后，需要在系统内同步扩展分区与文件系统。

### 官方镜像在线扩展系统盘（无需重启）

使用预装 `Cloud-Init` 的 CLab 官方镜像时，可以直接运行以下命令在线扩展根分区与文件系统（自动适配 `ext4`、`XFS` 与 `Btrfs`），无需重启实例：

```bash
sudo cloud-init single --name growpart --frequency always && sudo cloud-init single --name resizefs --frequency always && df -h /
```

### 手动扩展带分区的系统盘或数据盘

使用 `lsblk` 与 `df -hT` 确认根分区号及文件系统类型，然后执行对应命令：

```bash
# 如未安装 growpart，Debian 与 Ubuntu 可安装 cloud-guest-utils，Rocky Linux 与 Fedora 可安装 cloud-utils-growpart
# 将 1 替换为 lsblk 显示的实际分区号
sudo growpart /dev/sda 1

# ext4 文件系统
sudo resize2fs /dev/sda1

# XFS 文件系统
sudo xfs_growfs /

# Btrfs 文件系统
sudo btrfs filesystem resize max /
```

### 整盘格式化的裸数据盘

```bash
sudo resize2fs /dev/sdb
```

## 从已有启动盘创建云主机

如果在创建云主机时未勾选系统盘的“随实例删除”，删除旧实例后原系统盘会保留在云硬盘列表中。更换规格或重建实例时可以按以下步骤操作：

1. 删除旧实例，等待原系统盘状态恢复为 `available`。
2. 点击“创建云主机”，在第一步“启动源”中切换至“启动盘”。
3. 选择保留的原系统盘和新的目标规格，完成创建即可保留原有系统与文件。
