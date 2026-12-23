---
title: 镜像说明
---

# 镜像说明

CLab 每周自动构建并更新官方云镜像，新创建的实例可以直接使用，无需重复配置校内基础环境。在创建云主机页面中，官方镜像会按推荐顺序排列并标注版本通道标签（如 `LTS`、`Stable`、`Rolling`）。

## 官方镜像列表

| 分类        | 可用镜像                                                                   | 默认用户名 | 预配置北大软件源            |
| ----------- | -------------------------------------------------------------------------- | ---------- | --------------------------- |
| Debian      | `Debian 13 (Trixie)`（默认）、`Debian 12 (Bookworm)`、`Debian Sid`         | `debian`   | 已配置 `mirrors.pku.edu.cn` |
| Rocky Linux | `Rocky Linux 10`、`Rocky Linux 9`、`Rocky Linux 8`                         | `rocky`    | 已配置 `mirrors.pku.edu.cn` |
| Ubuntu      | `Ubuntu 26.10`、`Ubuntu 26.04 LTS`、`Ubuntu 24.04 LTS`、`Ubuntu 22.04 LTS` | `ubuntu`   | 已配置 `mirrors.pku.edu.cn` |
| Arch Linux  | `Arch Linux`                                                               | `arch`     | 已配置 `mirrors.pku.edu.cn` |
| Fedora      | `Fedora 45`                                                                | `fedora`   | 使用官方默认源              |

## 官方镜像默认配置

使用以上新版官方镜像创建云主机时，下列项目均已预先配置完成：

- **校内软件源**：Debian、Ubuntu、Rocky Linux 与 Arch Linux 默认指向 `mirrors.pku.edu.cn`，未登录网关即可安装和更新系统软件。Fedora 因校内镜像站未提供托管，保留官方默认源。
- **校内 NTP 与时区**：系统已启用 `chrony` 并同步校内 NTP 服务器（`162.105.129.88` 与 `162.105.129.122`），默认时区为 UTC+8（`Asia/Singapore`）。
- **DNS 配置**：云主机自动通过网络获取校内 DNS，无需手动修改解析配置。
- **预装工具包**：默认已安装 `clab-guest-tools`，可直接使用 `clabcli` 连接校园网网关与接收平台公告，详见 [CLab Guest Tools](/getting-started/guest-tools)。
- **常用系统设置**：已安装常规云环境代理并启用 `/tmp` 内存挂载；Rocky Linux 与 Fedora 默认关闭 SELinux，减少实验与容器环境的权限冲突；每周构建均会包含最新系统更新，每台新实例首次启动时都会独立生成全新的主机身份与 SSH 主机密钥。

## 上传自定义镜像

如需使用自定义系统镜像，可以在左侧导航栏进入“计算”下的“镜像”页面。

![自定义镜像页面](../assets/zh/images.png)

点击“+ 上传镜像”，填写名称、选择格式（默认为 `raw`，支持 `raw`、`qcow2`、`iso`、`vmdk` 与 `vhd`），然后选择本地镜像文件上传：

![上传镜像弹窗](../assets/zh/images-upload-modal.png)

上传完成后，在创建云主机第一步的“启动源”中切换至“自定义镜像”即可使用。
