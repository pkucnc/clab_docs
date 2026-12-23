---
title: 启动盘与数据盘
---

# 启动盘与数据盘

## 格式化并挂载新数据盘

将新建的空白数据盘挂载到云主机后，在系统内执行以下步骤：

1. 查看设备名（系统盘通常为 `/dev/sda`，首块数据盘通常为 `/dev/sdb`，以 `lsblk` 实际输出为准）：

```bash
lsblk
```

2. 格式化文件系统（会清空目标磁盘数据，请核对设备名）：

```bash
sudo mkfs.ext4 /dev/sdb
```

3. 挂载并配置开机自动挂载：

```bash
sudo mkdir -p /data
sudo mount /dev/sdb /data
sudo chown "$USER":"$USER" /data

UUID=$(sudo blkid -s UUID -o value /dev/sdb)
echo "UUID=${UUID} /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```

## 扩容后扩展分区与文件系统

### 官方镜像在线扩展系统盘

```bash
sudo cloud-init single --name growpart --frequency always && sudo cloud-init single --name resizefs --frequency always && df -h /
```

### 手动扩展带分区的磁盘

用 `lsblk` 与 `df -hT` 确认分区号和文件系统类型后执行（将 `1` 替换为实际分区号）：

```bash
sudo growpart /dev/sda 1

# ext4
sudo resize2fs /dev/sda1

# XFS
sudo xfs_growfs /

# Btrfs
sudo btrfs filesystem resize max /
```

### 整盘格式化的数据盘

```bash
sudo resize2fs /dev/sdb
```

## 从已有启动盘创建云主机

若删除实例时保留了原系统盘（状态为 `available`），在“创建云主机”第一步的“启动源”中切换至“启动盘”，选择该盘与所需规格即可重建实例并保留原有数据。
