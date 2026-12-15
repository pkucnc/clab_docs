---
title: CLab Guest Tools
---

# CLab Guest Tools

`clab-guest-tools` is the utility package for PKU CLab instances, providing PKU gateway authentication, remote desktop setup, and cluster login notices. Current official CLab images ship with this package preinstalled.

Source repository: [git.pku.edu.cn/lcpu/clab-guest-tools](https://git.pku.edu.cn/lcpu/clab-guest-tools).

## Commands

### Campus Gateway (`clabcli`)

Password input is hidden when connecting:

```bash
clabcli connect                # Connect to PKU gateway (free range by default)
clabcli connect --iprange fee  # Connect with paid range
clabcli status                 # Check campus and internet connectivity
clabcli disconnect             # Disconnect current gateway session
clabcli disconnect --all       # Disconnect all active sessions for your account
```

### Remote Desktop (`clabcli desktop`)

Configure and control a ShadowDesk remote desktop session:

```bash
clabcli desktop                  # Set up and start remote desktop
clabcli desktop --status         # Check service status
clabcli desktop --reset-password # Reset access password
clabcli desktop --stop           # Stop remote desktop services
```

### Cluster Notices (`clab-notify`)

SSH logins display active maintenance and platform announcements:

```bash
clab-notify --force   # Fetch and display current notices immediately
clab-notify --mute    # Mute login notices (or create ~/.hushlogin)
clab-notify --unmute  # Re-enable login notices
```

## Installing on Legacy or Custom Images

Install `clab-guest-tools` from the LCPU package repository so it stays updated with your system package manager.

### Debian and Ubuntu

```bash
sudo curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key \
  -o /usr/share/keyrings/clab-archive-keyring.asc
sudo tee /etc/apt/sources.list.d/clab.sources >/dev/null <<'EOF'
Types: deb
URIs: https://git.pku.edu.cn/api/packages/lcpu/debian
Suites: clab
Components: main
Signed-By: /usr/share/keyrings/clab-archive-keyring.asc
EOF
sudo apt-get update && sudo apt-get install -y clab-guest-tools
```

### Rocky Linux and Fedora

```bash
sudo tee /etc/yum.repos.d/clab.repo >/dev/null <<'EOF'
[clab]
name=PKU CLab Guest Tools (noarch)
baseurl=https://git.pku.edu.cn/api/packages/lcpu/rpm/noarch
enabled=1
gpgcheck=1
repo_gpgcheck=0
gpgkey=https://git.pku.edu.cn/api/packages/lcpu/rpm/repository.key
EOF
sudo dnf install -y clab-guest-tools
```

### Arch Linux

Append the following repository to `/etc/pacman.conf`:

```ini
[clab]
SigLevel = Optional TrustAll
Server = https://git.pku.edu.cn/api/packages/lcpu/generic/arch-repo/latest
```

Then install the package:

```bash
sudo pacman -Sy clab-guest-tools
```
