---
title: 常见问题
---

# 常见问题

## 切换新版与旧版控制台

在新版控制台顶栏点击“切换旧版”可以返回旧版界面，在旧版顶栏点击“切换新版界面”可以随时切回新版。两种界面共享相同的账号会话与后端资源，切换不会影响正在运行的实例与数据。

## 官方镜像软件源与时间同步

最新版官方镜像（Debian、Ubuntu、Rocky Linux 与 Arch Linux）已默认配置北京大学镜像站 `mirrors.pku.edu.cn` 与校内 NTP，无需手动修改即可更新和安装系统软件包。Fedora 保留官方默认源。详见[镜像说明](/getting-started/images)。

## SSH 密钥登录失败

出现 `Permission denied (publickey)` 时，请依次确认以下事项：

1. **登录用户名**：Debian 使用 `debian`，Ubuntu 使用 `ubuntu`，Rocky Linux 使用 `rocky`，Arch Linux 使用 `arch`，Fedora 使用 `fedora`，不要使用 `root`。
2. **本地私钥匹配**：确认本地使用的私钥与创建实例时选中的公钥成对。
3. **应急排查**：点击实例页面上的“控制台”按钮打开网页 VNC 排查配置。

## 访问校外网络

云主机接入校园网或通过外部路由器出网后，可以直接访问校内资源（如 `mirrors.pku.edu.cn` 与校内 NTP）。如需访问 GitHub、PyPI 或 Docker Hub 等校外站点，请在云主机内[登录校园网网关](/getting-started/introduction#登录校园网网关)。

## 实例状态变为 `SHELVED_OFFLOADED`

长期闲置的实例可能会被系统自动归档，此时会临时回收计算资源，但云硬盘中的全部数据都会完整保留。在“云主机”页面点击对应实例的“取消归档”按钮即可恢复开机。

## 云硬盘快照与备份

平台已禁用云硬盘快照功能，快照配额为 0。请使用 SSD 云硬盘的备份功能保护数据，详见[备份与恢复](/storage/volume-snapshots-and-backups)。

## 仅支持导入 SSH 公钥

为了保证私钥安全，新版控制台不提供服务端生成私钥功能。请在本地电脑执行 `ssh-keygen -t ecdsa -b 521` 生成密钥对，并将 `.pub` 公钥内容导入控制台。

## 配额不足

普通个人项目默认配额为 4 核 CPU、4 GiB 内存、100 GiB SSD、200 GiB HDD、1 个路由器与 1 个浮动 IP。如需因教学或科研申请更高配额，请联系 LCPU 运维团队。
