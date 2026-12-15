---
title: 官方镜像与自定义镜像
---

# 官方镜像与自定义镜像

CLab 通过自动化镜像构建流水线每周定期构建并发布官方 `raw` 云镜像，确保开箱即用、启动迅速且与校园网环境无缝兼容。

## 官方镜像列表

在创建云主机时，您可以按发行版标签选择以下由 CLab 持续维护的官方镜像：

| 分类        | 镜像名称                                                                   | 默认 SSH 用户名 | 预配置北大镜像源           |
| ----------- | -------------------------------------------------------------------------- | --------------- | -------------------------- |
| Debian      | `Debian 13 (Trixie)`（默认）、`Debian 12 (Bookworm)`、`Debian Sid`         | `debian`        | 是（`mirrors.pku.edu.cn`） |
| Rocky Linux | `Rocky Linux 10`、`Rocky Linux 9`、`Rocky Linux 8`                         | `rocky`         | 是（`mirrors.pku.edu.cn`） |
| Ubuntu      | `Ubuntu 26.10`、`Ubuntu 26.04 LTS`、`Ubuntu 24.04 LTS`、`Ubuntu 22.04 LTS` | `ubuntu`        | 是（`mirrors.pku.edu.cn`） |
| Arch Linux  | `Arch Linux`（滚动最新）                                                   | `arch`          | 是（`mirrors.pku.edu.cn`） |
| Fedora      | `Fedora 45`                                                                | `fedora`        | 默认上游 GeoIP metalink    |

::: tip 推荐使用官方镜像
所有官方镜像均以原始 `raw` 格式存储并采用 UEFI/Q35 硬件配置，创建云主机时可享受极速克隆与更优的磁盘/网络 I/O 性能。
:::

## 官方镜像已预配置项

使用上述新版 CLab 官方镜像创建云主机后，以下基础环境**均已自动配置就绪，无需手动折腾**：

- **校内软件镜像源**：Debian（含安全更新）、Ubuntu、Rocky Linux（含 EPEL）和 Arch Linux 均已默认指向北京大学镜像站 `mirrors.pku.edu.cn`，未登录网关即可高速更新与安装软件包（Fedora 因校内镜像站未托管，保留官方 GeoIP metalink）。
- **校内时间同步（NTP）与时区**：已启用 `chrony` 并指向校内 NTP 服务器（`162.105.129.88`、`162.105.129.122`），默认时区为 `Asia/Singapore`（UTC+8）。
- **DNS 自动配置**：通过云平台 DHCP 自动下发校内 DNS（`162.105.129.122`），并在使用 `systemd-resolved` 的发行版中配置备用校内 DNS。
- **云环境与性能优化**：
  - 已预装并启用 `qemu-guest-agent`，支持平滑关机与文件系统静默（quiesce）备份；
  - 已启用 TCP `BBR` + `fq` 拥塞控制，并调大 `fs.inotify.max_user_watches`（`524288`）与 `max_user_instances`（`1024`），适配 VS Code Remote、前端热重载等开发场景；
  - `/tmp` 默认挂载为 `tmpfs`，已启用定期 `fstrim.timer` 自动回收磁盘空间；
  - Rocky Linux 与 Fedora 默认关闭 SELinux（`selinux=0`），减少容器与教学实验权限排错成本；
  - 已关闭 SSH 反向 DNS 查询（`UseDNS no`）并启用串口控制台（`console=ttyS0`），方便在控制台日志中排障。
- **每周构建与彻底清理**：流水线每周构建并应用最新系统安全更新，同时彻底清理构建期临时文件、机器 ID 与 SSH 主机密钥；您的每台新实例首次启动时都会独立生成全新的 `/etc/machine-id` 与 SSH 主机密钥。

## 上传自定义镜像

如果官方镜像无法满足特殊内核或操作系统需求，可以在左侧导航栏进入 **计算 → 镜像** 页面管理项目私有镜像。

![自定义镜像页面](../assets/zh/images.png)

点击右上角 **+ 上传镜像**，填写镜像名称、选择镜像格式（支持 `qcow2`、`raw`、`iso`、`vmdk`、`vdi` 等）与最小磁盘容量后上传本地镜像文件：

![上传镜像弹窗](../assets/zh/images-upload-modal.png)

上传完成后，在创建云主机的 **1. 计算与存储 → 启动源** 中切换到 **自定义镜像** 标签即可选择您上传的镜像启动实例。
