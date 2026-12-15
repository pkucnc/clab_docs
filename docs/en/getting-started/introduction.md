---
title: Quick Start
---

# Quick Start

This guide covers creating and connecting to your first virtual machine in the new CLab Console.

::: tip Network Access
Official CLab images come pre-configured with `mirrors.pku.edu.cn`, so package installs and updates work before gateway login. For external internet access, [authenticate with the PKU gateway](#pku-gateway-authentication) inside your VM.
:::

## Prepare an SSH Key

Use [Windows Terminal](https://aka.ms/terminal) on Windows, or the built-in Terminal on macOS and Linux.

CLab Console only imports public keys so your private key stays on your device. If you do not already have an SSH keypair, generate an `ed25519` key locally:

```bash
ssh-keygen -t ed25519
```

If `~/.ssh/id_ed25519.pub` or `~/.ssh/id_rsa.pub` already exists, reuse it instead of overwriting it. Copy your public key line:

```bash
cat ~/.ssh/id_ed25519.pub
```

## Sign In

Open [https://clab.pku.edu.cn](https://clab.pku.edu.cn) and sign in with PKU unified authentication. First-time users must accept the user agreement and wait about 10 seconds for initial setup.

On **Overview**, check your quota and click **+ Create Instance**.

![CLab Console Overview](../../assets/en/overview.png)

## Create an Instance

### Step 1: Compute and Disk

1. **Flavor**: Defaults to `p4` (4 vCPU, 4 GiB RAM) under **P-series**. Pick `p1` to `p3` if remaining quota is lower. The **Summary** panel on the right previews projected quota usage. See [Instances and Flavors](/en/compute/instance-operations#flavor-specifications) for all sizes.
2. **Boot Source**: Defaults to `Debian 13 (Trixie)`. Pick another official distro tab (Debian, Rocky Linux, Ubuntu, Arch Linux, or Fedora), or switch to **Custom** or **Bootable Disk**. See [Images](/en/getting-started/images).
3. **Storage**: System disk defaults to SSD. Keep **Delete with instance** checked unless you plan to keep the root disk after deleting the VM. Click **+ Add Data Disk** if you also want an HDD data volume.

Click **Next**.

![Create Instance Step 1: Compute and Disk](../../assets/en/create-step1-compute.png)

### Step 2: Network

- **Campus Network**: Select `pku-new` or `pku`. The VM receives a campus IPv4 and IPv6 address reachable directly via SSH from campus. Most single-VM setups only need Campus Network.
- **Project Networks**: Switch here to attach the VM to a private VPC. See [Campus Network and VPC](/en/networking/private-network).
- **Security Groups**: `default` is selected automatically. See [Security Groups](/en/networking/security-group) for custom rules.

Click **Next**.

![Create Instance Step 2: Network](../../assets/en/create-step2-network.png)

### Step 3: Access

1. **Instance Name**: Keep the prefilled random name, click the regenerate icon, or enter your own.
2. **Auth**: Choose **SSH Key**. Click **+ Import Key** to paste your `.pub` key if not already imported. Password login and `Cloud-Init` user data are also supported.
3. Review **Summary** on the right, then click **Create Instance**.

![Create Instance Step 3: Access](../../assets/en/create-step3-access.png)

Wait until the instance status changes to `ACTIVE`.

## Connect via SSH

Open the instance's **Details** page and copy its IPv4 address from **Network**.

![Instance Details Page](../../assets/en/instance-detail.png)

Connect from your terminal:

```bash
ssh <username>@<ip-address>
```

Default usernames for official images:

| Distribution | Username |
| ------------ | -------- |
| Debian       | `debian` |
| Rocky Linux  | `rocky`  |
| Ubuntu       | `ubuntu` |
| Arch Linux   | `arch`   |
| Fedora       | `fedora` |

Type `yes` to confirm the host fingerprint on first login. To authorize additional devices later, append extra `.pub` lines to `~/.ssh/authorized_keys` without changing ownership or permissions.

## PKU Gateway Authentication

Authenticate inside your VM whenever you need external internet access.

### Using `clabcli`

Install `clab-guest-tools`:

Debian and Ubuntu:

```bash
codename=$(. /etc/os-release && echo "${VERSION_CODENAME}")
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key -o /etc/apt/keyrings/lcpu.asc
echo "deb [signed-by=/etc/apt/keyrings/lcpu.asc] https://git.pku.edu.cn/api/packages/lcpu/debian ${codename} main" | sudo tee /etc/apt/sources.list.d/lcpu.list
sudo apt update && sudo apt install -y clab-guest-tools
```

Rocky Linux:

```bash
sudo curl -fsSL -o /etc/yum.repos.d/lcpu.repo "https://git.pku.edu.cn/api/packages/lcpu/rpm/el$(rpm -E %{rhel}).repo"
sudo dnf install -y clab-guest-tools
```

Connect or disconnect (password input is hidden):

```bash
clabcli connect
clabcli disconnect
```

### Using a Python Script

Save the script as `login.py` and run `python3 login.py` (standard library only):

```python
#!/usr/bin/env python3
import getpass
import urllib.parse
import urllib.request

username = input("PKU ID: ")
password = getpass.getpass("ITS Password: ")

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

## Transfer Files

Use `scp` to copy files or directories between your computer and your VM:

```bash
# Upload a file to the home directory (keep the trailing colon)
scp test.cpp debian@10.129.x.x:

# Upload a directory
scp -r ./project debian@10.129.x.x:~/project

# Download a file or directory
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
