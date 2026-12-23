---
title: 常见问题
---

# 常见问题

## 切换控制台界面版本

点击顶栏“切换旧版”或“切换新版”即可在两套界面间切换。

## SSH 登录失败

出现 `Permission denied (publickey)` 时，请核对：

1. **用户名**：Debian 为 `debian`，Ubuntu 为 `ubuntu`，Rocky Linux 为 `rocky`，Arch Linux 为 `arch`，Fedora 为 `fedora`。
2. **私钥**：确认本地私钥与创建实例时导入的公钥匹配。
3. **应急排查**：使用实例页面“控制台”按钮打开网页 VNC 登录排查。

## 访问校外网络

在云主机内运行 `clabcli connect` 登录校园网网关，详见[登录校园网网关](/getting-started/introduction#登录校园网网关)。

## 重置实例密码

运行中的官方镜像实例可在实例详情页或列表“更多操作（`⋯`）”中点击“重置密码”，在线修改默认账号密码。

## 实例状态为“已归档”

长期闲置的实例可能会自动归档，云硬盘数据保留；点击“取消归档”并确认即可恢复开机。毕业离校后长期闲置账号的数据可能会被清理。

## 申请更高配额

个人项目默认配额为 4 vCPU、4 GiB 内存、100 GiB SSD、200 GiB HDD、1 个路由器与 1 个浮动 IP。如需因教学或科研调整配额，请联系 `linuxclub@pku.edu.cn`。
