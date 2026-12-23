---
title: CLab Guest Tools
---

# CLab Guest Tools

`clab-guest-tools` is preinstalled in official images for PKU gateway login, remote desktop setup, and platform notices. Source: [git.pku.edu.cn/lcpu/clab-guest-tools](https://git.pku.edu.cn/lcpu/clab-guest-tools).

## Campus Gateway (`clabcli`)

```bash
clabcli connect                # Connect (free IP range)
clabcli connect --iprange fee  # Connect (paid IP range)
clabcli status                 # Check connectivity
clabcli disconnect             # Disconnect current session
clabcli disconnect --all       # Disconnect all sessions
```

## Remote Desktop (`clabcli desktop`)

```bash
clabcli desktop                  # Initialize or start remote desktop
clabcli desktop --status         # Show status
clabcli desktop --reset-password # Reset access password
clabcli desktop --stop           # Stop remote desktop
```

## Platform Notices (`clab-notify`)

```bash
clab-notify --force   # Refresh and show latest notices
clab-notify --mute    # Mute login notices (or touch ~/.hushlogin)
clab-notify --unmute  # Unmute login notices
```

## Manual Installation

For older instances or custom images without `clab-guest-tools`.

### Debian & Ubuntu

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

### Rocky Linux & Fedora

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

Append to `/etc/pacman.conf`:

```ini
[clab]
SigLevel = Optional TrustAll
Server = https://git.pku.edu.cn/api/packages/lcpu/generic/arch-repo/latest
```

Then install:

```bash
sudo pacman -Sy clab-guest-tools
```
