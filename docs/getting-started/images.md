---
title: 镜像说明
---

# 镜像说明

## 官方镜像

| 分类        | 可用镜像                                                                   | 默认用户名 | 校内软件源                  |
| ----------- | -------------------------------------------------------------------------- | ---------- | --------------------------- |
| Debian      | `Debian 13 (Trixie)`（默认）、`Debian 12 (Bookworm)`、`Debian Sid`         | `debian`   | 已配置 `mirrors.pku.edu.cn` |
| Rocky Linux | `Rocky Linux 10`、`Rocky Linux 9`、`Rocky Linux 8`                         | `rocky`    | 已配置 `mirrors.pku.edu.cn` |
| Ubuntu      | `Ubuntu 26.10`、`Ubuntu 26.04 LTS`、`Ubuntu 24.04 LTS`、`Ubuntu 22.04 LTS` | `ubuntu`   | 已配置 `mirrors.pku.edu.cn` |
| Arch Linux  | `Arch Linux`                                                               | `arch`     | 已配置 `mirrors.pku.edu.cn` |
| Fedora      | `Fedora 45`                                                                | `fedora`   | 官方默认源                  |

官方镜像已预配置校内软件源（Fedora 除外）、校内 NTP、UTF-8 与 UTC+8 时区及 [CLab Guest Tools](/getting-started/guest-tools)。

## 上传自定义镜像

在左侧导航栏进入“计算”下的“镜像”页面：

![自定义镜像页面](../assets/zh/images.png)

点击“+ 上传镜像”，填写名称、选择系统发行版与磁盘格式（支持 `raw`、`qcow2`、`iso`、`vmdk` 与 `vhd`），选择本地文件上传：

![上传镜像弹窗](../assets/zh/images-upload-modal.png)

上传完成后，在创建云主机的“启动源”中切换至“自定义镜像”即可使用。
