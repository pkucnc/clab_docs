---
title: Mirrors and NTP
---

# Mirrors and NTP

Official images already include PKU mirrors and campus NTP (Fedora uses upstream mirrors). Use these steps for older instances or custom images.

## PKU Package Mirrors

### Debian 12 & Debian 13

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

If using `/etc/apt/sources.list`:

```bash
sudo sed -i 's|http://deb\.debian\.org|https://mirrors.pku.edu.cn|g; s|http://security\.debian\.org|https://mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list
sudo apt update
```

### Ubuntu 24.04 & Ubuntu 26.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list.d/ubuntu.sources
sudo apt update
```

### Ubuntu 22.04

```bash
sudo sed -i 's|//[^/]*ubuntu\.com|//mirrors.pku.edu.cn|g' /etc/apt/sources.list
sudo apt update
```

### Rocky Linux 9 & Rocky Linux 10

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

Add to the top of `/etc/pacman.d/mirrorlist`, then run `sudo pacman -Syy`:

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

## Campus NTP

Install `chrony` and add the campus NTP servers to `/etc/chrony/chrony.conf` (Debian/Ubuntu) or `/etc/chrony.conf` (Rocky Linux/Fedora/Arch Linux):

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

Enable and verify:

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
