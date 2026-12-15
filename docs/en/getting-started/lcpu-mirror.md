---
title: Mirrors and NTP
---

# Mirrors and NTP

The Peking University mirror (`mirrors.pku.edu.cn`) is hosted on campus and works without gateway authentication.

::: tip Pre-configured on Official Images
Current official CLab images (Debian, Ubuntu, Rocky Linux, and Arch Linux) already configure PKU mirrors and campus NTP. See [Images](/en/getting-started/images).

Use the manual commands below only on legacy instances or custom-uploaded images.
:::

## Configure PKU Mirrors

### Debian 12 and Debian 13

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

For `/etc/apt/sources.list`:

```bash
sudo sed -i 's|http://deb\.debian\.org|https://mirrors.pku.edu.cn|g; s|http://security\.debian\.org|https://mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list
sudo apt update
```

### Ubuntu 24.04 and Ubuntu 26.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list.d/ubuntu.sources
sudo apt update
```

### Ubuntu 22.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list
sudo apt update
```

### Rocky Linux 9 and Rocky Linux 10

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

Prepend the following line to `/etc/pacman.d/mirrorlist`, then run `sudo pacman -Syy`:

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

## Configure Campus NTP

PKU provides campus NTP servers at `162.105.129.88` and `162.105.129.122`. After installing `chrony`, add these servers to `/etc/chrony/chrony.conf` on Debian and Ubuntu, or `/etc/chrony.conf` on Rocky Linux, Fedora, and Arch Linux:

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

Enable the service and verify time sync:

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
