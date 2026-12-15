---
title: 校内镜像站与时间同步
---

# 校内镜像站与时间同步

北京大学开源软件镜像站 `mirrors.pku.edu.cn` 位于校园网内，下载速度快且**无需登录网关即可访问**。

::: tip 新版官方镜像已默认配置
如果您使用的是 CLab 提供的最新版官方镜像（Debian 12/13/Sid、Ubuntu 22.04–26.10、Rocky Linux 8/9/10、Arch Linux），**系统软件源与校内 NTP 时间同步均已在镜像中预先配置完成，无需重复操作**。详见[官方镜像与自定义镜像](/getting-started/images)。

以下手动配置方法适用于历史实例或您自行上传的自定义镜像。
:::

## 手动配置北大软件源

### Debian 12 / 13（DEB822 格式）

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

如仍使用旧版 `/etc/apt/sources.list`：

```bash
sudo sed -i 's|http://deb\.debian\.org|https://mirrors.pku.edu.cn|g; s|http://security\.debian\.org|https://mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list
sudo apt update
```

### Ubuntu 24.04 / 26.04（DEB822 格式）

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list.d/ubuntu.sources
sudo apt update
```

### Ubuntu 22.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list
sudo apt update
```

### Rocky Linux 9 / 10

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

编辑 `/etc/pacman.d/mirrorlist`，在文件顶部添加：

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

然后执行 `sudo pacman -Syy`。

## 手动配置校内 NTP 时间同步

CLab 校内提供低延迟 NTP 服务器 `162.105.129.88` 与 `162.105.129.122`，无需登录外网网关即可同步系统时间。如自定义镜像未配置 `chrony`，可安装并写入如下配置（Debian/Ubuntu 为 `/etc/chrony/chrony.conf`，Rocky/Fedora/Arch 为 `/etc/chrony.conf`）：

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

重启服务并确认同步状态：

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
