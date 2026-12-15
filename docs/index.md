---
title: PKU CLab 文档
---

# 欢迎使用 PKU CLab 文档

PKU CLab 是由北京大学学生 Linux 俱乐部（LCPU）开发与维护的校内免费云计算平台，面向北大教学与科研场景提供开箱即用的虚拟机、云硬盘和虚拟网络服务。

## 快速导航

- [快速上手](/getting-started/introduction)：从准备 SSH 密钥到通过新版控制台三步创建并连接云主机
- [官方镜像与自定义镜像](/getting-started/images)：了解已预配置北大镜像源与校内 NTP 的官方镜像，以及如何上传自定义镜像
- [校内镜像站与时间同步](/getting-started/lcpu-mirror)：手动配置 `mirrors.pku.edu.cn` 软件源与校内时间服务器
- [实例管理与规格说明](/compute/instance-operations)：电源操作、网页 VNC 控制台、取消归档（Unshelve）、SSH 密钥与 `P`/`L`/`E` 系列规格说明
- [校园网与自组网（VPC）](/networking/private-network)：区分校园网与项目私有网络，一键创建 VPC 与子网
- [路由器与浮动 IP](/networking/router-and-floating-ip)：为私有网络配置外网出口与浮动 IP 映射
- [安全组](/networking/security-group)：配置入站与出站防火墙规则
- [云硬盘与存储类型](/storage/volume-type)：SSD 与 HDD 云硬盘的创建、挂载、在线扩容与更改类型
- [云硬盘备份与恢复](/storage/volume-snapshots-and-backups)：使用 SSD 云硬盘备份保护重要数据
- [进阶用法（启动盘与数据盘）](/storage/advanced)：从启动盘重建云主机与格式化挂载数据盘
- [常见问题](/faq)：网关登录、SSH 连接、归档实例、快照与配额说明

::: info 旧版控制台文档
如果您仍在使用旧版 OpenStack Skyline 控制台，可在顶部导航栏切换到 [旧版控制台（归档）](/legacy/)。
:::
