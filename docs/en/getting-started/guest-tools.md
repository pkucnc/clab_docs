---
title: CLab Guest Tools
---

# CLab Guest Tools

`clab-guest-tools` is preinstalled in official images for PKU gateway login, remote desktop setup, and platform notices.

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

## Install and Update

Official images already include the package repository, so you can run the update command directly. For older instances or custom images, configure the repository first.

### Debian & Ubuntu

Configure repository and install:

```bash
sudo curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key \
  -o /usr/share/keyrings/clab-archive-keyring.asc
sudo tee /etc/apt/sources.list.d/clab.sources >/dev/null <<'EOF'
Types: deb
URIs: https://git.pku.edu.cn/api/packages/lcpu/debian
Suites: clab
Components: main
Architectures: all
Signed-By: /usr/share/keyrings/clab-archive-keyring.asc
EOF
sudo apt-get update && sudo apt-get install -y clab-guest-tools
```

Update:

```bash
sudo apt-get update && sudo apt-get install --only-upgrade -y clab-guest-tools
```

### Rocky Linux & Fedora

Configure repository and install:

```bash
sudo tee /etc/yum.repos.d/clab.repo >/dev/null <<'EOF'
[clab]
name=PKU CLab Guest Tools (noarch)
baseurl=https://git.pku.edu.cn/api/packages/lcpu/rpm/noarch
enabled=1
gpgcheck=1
repo_gpgcheck=1
gpgkey=https://git.pku.edu.cn/api/packages/lcpu/rpm/repository.key
EOF
sudo dnf install -y clab-guest-tools
```

Update:

```bash
sudo dnf upgrade -y clab-guest-tools
```

### Arch Linux

Import and locally sign the repository GPG key (`2AF97ED740470EF61D2EC9C74899E4DBA8D05BC5`):

```bash
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/arch/repository.key -o /tmp/clab-arch.key
sudo pacman-key --add /tmp/clab-arch.key
sudo pacman-key --lsign-key 2AF97ED740470EF61D2EC9C74899E4DBA8D05BC5
rm -f /tmp/clab-arch.key
```

Append the repository to `/etc/pacman.conf`:

```ini
[clab]
SigLevel = Required
Server = https://git.pku.edu.cn/api/packages/lcpu/arch/clab/$arch
```

Install or update:

```bash
sudo pacman -Sy clab-guest-tools
```
