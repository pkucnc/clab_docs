---
title: Quick Start
---

# Quick Start

## Prepare an SSH Client and Key

You need a terminal and SSH client. On Windows, install [Windows Terminal](https://aka.ms/terminal) (preinstalled on Windows 11); on macOS and Linux, use the built-in terminal.

Next, prepare an SSH key pair. If `id_ecdsa.pub`, `id_ed25519.pub`, or `id_rsa.pub` already exists in the `.ssh` folder under your home directory, reuse it directly and **do not regenerate or overwrite it**.

::: tip Home Directory
`C:\Users\<username>` on Windows, `/Users/<username>` on macOS, and `/home/<username>` on Linux.
:::

If you do not have a key pair yet, generate an ECDSA P-521 key pair (if prompted to overwrite an existing file, choose **no** and reuse the existing key):

```bash
ssh-keygen -t ecdsa -b 521
```

If Windows reports that `ssh-keygen` is not found, update Windows or install the free [Xshell](https://www.netsarang.com/en/free-for-home-school/) client.

Display and copy the entire public key line:

```bash
cat ~/.ssh/id_ecdsa.pub
```

## Sign In

Visit [https://clab.pku.edu.cn](https://clab.pku.edu.cn) and sign in via PKU IAAA. After accepting the user agreement on first login and waiting briefly for initialization, click **+ Create Instance** on the **Overview** page.

![Console Overview](../../assets/en/overview.png)

## Create an Instance

### 1. Compute & Storage

1. **Flavor**: Choose a CPU and memory size (P Series fits most workloads; see [Flavors](/en/compute/instance-operations#flavors)).
2. **Boot Source**: Defaults to `Debian 13 (Trixie)`; Rocky Linux, Ubuntu, Arch Linux, and Fedora are also available.
3. **Storage**: SSD is recommended for the root disk and HDD for large data volumes.

![Create Instance Step 1: Compute and Storage](../../assets/en/create-step1-compute.png)

### 2. Network

- **Campus Network**: Choose `pku-new` or `pku` for direct campus SSH access.
- **Project Networks**: Select an existing private VPC for internal multi-instance networking; see [Campus Network and VPC](/en/networking/private-network).
- **Security Groups**: `default` is selected; see [Security Groups](/en/networking/security-group) for custom rules.

![Create Instance Step 2: Network](../../assets/en/create-step2-network.png)

### 3. Access

1. **Name**: Keep the auto-generated name or enter your own.
2. **Authentication**: Choose **SSH Keypair** (recommended) and click **+ Import Key** to paste your `.pub` key. Password login and `Cloud-Init` scripts are also supported.
3. Click **Create Instance**.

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

Type `yes` on first connection to accept the host fingerprint. To authorize additional devices, append their `.pub` keys to `~/.ssh/authorized_keys` (without `sudo`, keeping file permissions unchanged).

## Campus Network Gateway Login

For off-campus internet access, run preinstalled `clabcli` inside the instance (password input is hidden; press Enter when done):

```bash
clabcli connect      # Connect to campus gateway
clabcli status       # Check connectivity
clabcli disconnect   # Disconnect
```

For images without `clabcli`, install [CLab Guest Tools](/en/getting-started/guest-tools) or save the following as `login.py` and run `python3 login.py`:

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

Use `scp` to copy files or directories (keep the trailing `:` when uploading to your home directory):

```bash
# Upload a file or directory
scp test.cpp debian@10.129.x.x:
scp -r ./project debian@10.129.x.x:~/project

# Download a file or directory to the current local folder
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
