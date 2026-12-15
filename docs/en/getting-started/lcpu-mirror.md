---
title: Campus Mirrors & NTP
---

# Campus Mirrors & NTP

The Peking University Open Source Mirror (`mirrors.pku.edu.cn`) is hosted on campus and works at high speed **without ITS gateway authentication**.

::: tip Already Configured on Official CLab Images
If you launched your VM from a current official CLab image (Debian 12/13/Sid, Ubuntu 22.04–26.10, Rocky Linux 8/9/10, or Arch Linux), **both PKU package mirrors and campus NTP (`chrony`) are already pre-configured**. See [Official & Custom Images](/en/getting-started/images).

Use the manual steps below only for legacy instances or your own custom-uploaded images.
:::

## Manual PKU Mirror Setup

### Debian 12 / 13 (DEB822)

```bash
sudo sed -i 's|deb\.debian\.org|mirrors.pku.edu.cn|g; s|security\.debian\.org|mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list.d/debian.sources
sudo apt update
```

For legacy `/etc/apt/sources.list`:

```bash
sudo sed -i 's|http://deb\.debian\.org|https://mirrors.pku.edu.cn|g; s|http://security\.debian\.org|https://mirrors.pku.edu.cn|g' \
  /etc/apt/sources.list
sudo apt update
```

### Ubuntu 24.04 / 26.04 (DEB822)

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

Prepend the following line to `/etc/pacman.d/mirrorlist`:

```plain
Server = https://mirrors.pku.edu.cn/archlinux/$repo/os/$arch
```

Then run `sudo pacman -Syy`.

## Manual Campus NTP Setup

PKU provides on-campus NTP servers at `162.105.129.88` and `162.105.129.122` (accessible without ITS login). On custom images using `chrony`, configure `/etc/chrony/chrony.conf` (Debian/Ubuntu) or `/etc/chrony.conf` (Rocky/Fedora/Arch):

```ini
server 162.105.129.88 iburst
server 162.105.129.122 iburst
```

Enable the service and verify synchronization:

```bash
sudo systemctl enable --now chronyd 2>/dev/null || sudo systemctl enable --now chrony
chronyc sources
```
