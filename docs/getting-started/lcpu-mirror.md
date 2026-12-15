---
title: 镜像站与时间同步
---

# 镜像站与时间同步

北京大学开源软件镜像站 `mirrors.pku.edu.cn` 位于校内，下载速度快，且无需登录网关即可访问。

::: tip 新版官方镜像无需手动配置
如果您使用的是最新版 CLab 官方镜像（Debian、Ubuntu、Rocky Linux 与 Arch Linux），软件源与校内 NTP 时间同步均已在镜像内预先配置完成，无需再执行下方命令。详见[镜像说明](/getting-started/images)。

以下配置仅适用于旧实例或自定义上传的镜像。
:::

## 配置北大软件源

### Debian 12 与 Debian 13

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

如系统仍使用 `/etc/apt/sources.list`：

```bash
sudo sed -i 's|http://deb\.debian\.org|https://mirrors.pku.edu.cn|g; s|http://security\.debian\.org|https://mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list
sudo apt update
```

### Ubuntu 24.04 与 Ubuntu 26.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list.d/ubuntu.sources
sudo apt update
```

### Ubuntu 22.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list
sudo apt update
```

### Rocky Linux 9 与 Rocky Linux 10

```bash
sudo sed -e 's|^mirrorlist=|#mirrorlist=|g' \
    -e 's|^#baseurl=http://dl\.rockylinux\.org/\$contentdir|baseurl=https://mirrors.pku.edu.cn/rocky|g' \
    -i.bak \
    /etc/yum.repos.d/rocky.repo \
    /etc/yum.repos.d/rocky-extras.repo
sudo dnf makecache
```

### Rocky Linux 8

```bash
sudo sed -e 's|^mirrorlist=|#mirrorlist=|g' \
    -e 's|^#baseurl=http://dl\.rockylinux\.org/\$contentdir|baseurl=https://mirrors.pku.edu.cn/rocky|g' \
    -i.bak \
    /etc/yum.repos.d/Rocky-AppStream.repo \
    /etc/yum.repos.d/Rocky-BaseOS.repo \
    /etc/yum.repos.d/Rocky-Extras.repo \
    /etc/yum.repos.d/Rocky-PowerTools.repo
sudo dnf makecache
```

### Arch Linux

在 `/etc/pacman.d/mirrorlist` 顶部插入以下一行，随后执行 `sudo pacman -Syy`：

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

## 配置校内 NTP 时间同步

校内提供 NTP 服务器 `162.105.129.88` 与 `162.105.129.122`，无需登录外网网关即可使用。安装 `chrony` 后，将以下内容写入配置文件（Debian 与 Ubuntu 位于 `/etc/chrony/chrony.conf`，Rocky Linux、Fedora 与 Arch Linux 位于 `/etc/chrony.conf`）：

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

启动服务并检查同步状态：

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
