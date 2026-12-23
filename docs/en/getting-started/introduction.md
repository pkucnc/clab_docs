---
title: Quick Start
---

# Quick Start

## Prepare an SSH Key

Generate an SSH key pair locally (or reuse an existing `~/.ssh/id_ecdsa.pub`, `~/.ssh/id_ed25519.pub`, or `~/.ssh/id_rsa.pub`):

```bash
ssh-keygen -t ecdsa -b 521
cat ~/.ssh/id_ecdsa.pub
```

Copy the entire public key line.

## Sign In

Visit [https://clab.pku.edu.cn](https://clab.pku.edu.cn) and sign in via PKU IAAA. After accepting the user agreement on first login, you land on the **Overview** page. Click **+ Create Instance** to start.

![Console Overview](../../assets/en/overview.png)

## Create an Instance

### 1. Compute & Storage

1. **Flavor**: Choose a CPU and memory size (see [Flavors](/en/compute/instance-operations#flavors)). The summary panel updates quota usage live.
2. **Boot Source**: Defaults to `Debian 13 (Trixie)`. Switch tabs for other official distros, **Custom Images**, or a **Bootable Volume**.
3. **Storage**: Choose the root disk class (`SSD` or `HDD`) and size, toggle **Delete on termination**, or click **+ Add Data Disk**.

![Create Instance Step 1: Compute and Storage](../../assets/en/create-step1-compute.png)

### 2. Network

- **Campus Network**: Choose `pku-new` or `pku` for direct campus IPv4 and IPv6 addresses.
- **Project Networks**: Switch to **Project Networks** to select a VPC, or follow the link to create one.
- **Security Groups**: `default` is selected automatically; add custom groups as needed.

![Create Instance Step 2: Network](../../assets/en/create-step2-network.png)

### 3. Access

1. **Name**: Keep the auto-generated name or enter your own.
2. **Authentication**: Choose **SSH Keypair** (recommended) and click **+ Import Key** to paste your `.pub` key (the name auto-fills from the key comment). Password login and `Cloud-Init` scripts are also available.
3. Review the summary panel and click **Create Instance**.

![Create Instance Step 3: Access](../../assets/en/create-step3-access.png)

## Connect via SSH

Wait until the status becomes `ACTIVE`, open the instance detail page, and click the IPv4 address under **Network** to copy it.

![Instance Detail](../../assets/en/instance-detail.png)

Connect from your terminal:

```bash
ssh <username>@<ip-address>
```

Default usernames for official images:

| Distribution | Default User |
| ------------ | ------------ |
| Debian       | `debian`     |
| Rocky Linux  | `rocky`      |
| Ubuntu       | `ubuntu`     |
| Arch Linux   | `arch`       |
| Fedora       | `fedora`     |

To authorize additional devices, append their `.pub` keys to `~/.ssh/authorized_keys`.

## Campus Network Gateway Login

For off-campus internet access, sign in to the PKU gateway inside the instance using preinstalled `clabcli`:

```bash
clabcli connect      # Connect to campus gateway
clabcli status       # Check connectivity
clabcli disconnect   # Disconnect
```

For images without `clabcli`, install [CLab Guest Tools](/en/getting-started/guest-tools) or run this script (`python3 login.py`):

```python
#!/usr/bin/env python3
import getpass
import urllib.parse
import urllib.request

username = input("PKU ID: ")
password = getpass.getpass("Gateway password: ")

params = urllib.parse.urlencode(
    {
        "username": username,
        "password": password,
        "iprange": "free",
        "cmd": "open",
    }
)
req = urllib.request.Request(
    f"https://its4.pku.edu.cn/cas/ITSClient?{params}",
    method="POST",
    headers={"Content-Type": "application/x-www-form-urlencoded"},
)
with urllib.request.urlopen(req, timeout=15) as resp:
    print(resp.read().decode("utf-8", errors="replace"))
```

## File Transfer

Use `scp` to copy files and directories:

```bash
scp test.cpp debian@10.129.x.x:
scp -r ./project debian@10.129.x.x:~/project
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
