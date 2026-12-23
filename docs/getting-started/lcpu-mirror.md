---
title: 镜像站与时间同步
---

# 镜像站与时间同步

官方镜像已预配置校内软件源与 NTP（Fedora 保留官方源），以下步骤适用于旧实例或自定义镜像。

## 配置北大软件源

### Debian 12 与 Debian 13

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

如系统使用 `/etc/apt/sources.list`：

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

在 `/etc/pacman.d/mirrorlist` 顶部添加以下行后执行 `sudo pacman -Syy`：

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

## 配置校内 NTP

安装 `chrony` 后，将校内 NTP 服务器写入配置文件（Debian 与 Ubuntu 位于 `/etc/chrony/chrony.conf`，Rocky Linux、Fedora 与 Arch Linux 位于 `/etc/chrony.conf`）：

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

启动服务并验证：

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
