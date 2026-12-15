---
title: Quick Start
---

# Quick Start

Virtual machines (instances) are the core resource on PKU CLab. This guide walks you through launching, connecting to, and using your first cloud instance in the new **CLab Console**.

::: tip Tip
To reach the external internet (such as GitHub, PyPI, or VS Code Remote Server), [authenticate with the PKU ITS gateway](#authenticating-with-the-pku-gateway) inside your VM. If you use an official CLab image, PKU campus mirrors (`mirrors.pku.edu.cn`) are already pre-configured so **system package updates and installs work at full campus speed even before gateway login**.
:::

## 1. Prepare Your Terminal & SSH Key

You need a terminal and an OpenSSH client on your computer:

- **Windows**: [Windows Terminal](https://aka.ms/terminal) is recommended (built into Windows 11).
- **macOS / Linux**: Use the built-in Terminal app.

CLab Console uses **import-only SSH keys** so your private key never leaves your local machine. If you do not already have an SSH keypair, generate an `ed25519` keypair locally:

```bash
ssh-keygen -t ed25519
```

::: tip Note
Your home directory is `C:\Users\<username>` on Windows and `~` (`/Users/<username>` or `/home/<username>`) on macOS/Linux. If `~/.ssh/id_ed25519.pub` or `~/.ssh/id_rsa.pub` already exists, reuse it instead of overwriting it.
:::

Print and copy your public key (the entire line starting with `ssh-ed25519` or `ssh-rsa`):

```bash
cat ~/.ssh/id_ed25519.pub
```

## 2. Sign In & Inspect Your Quota

Visit [https://clab.pku.edu.cn](https://clab.pku.edu.cn) and sign in with Peking University unified authentication (IAAA). First-time users must accept the user agreement and wait ~10 seconds for initial project provisioning.

On the **Overview** page, you can check your project's resource quotas (CPU, RAM, Disks, HDD, SSD, Total Storage) and running instances. Click **+ Create Instance** in the top-right corner to begin.

![CLab Console Overview](../../assets/en/overview.png)

## 3. Create an Instance in 3 Steps

### Step 1: Compute & Disk

Configure compute flavor, boot source, and storage in **1. Compute & Disk**:

1. **Flavor**: Defaults to `p4` (4 vCPU / 4 GiB) under **P-series** (Playgrounds; choose `p1`–`p3` if you have less remaining quota). Switch between **P-series**, **L-series**, and **E-series** as needed — the sticky **Summary** panel on the right displays live projected quota usage. See [Instances & Flavors](/en/compute/instance-operations#flavor-specifications) for the full catalog.
2. **Boot Source**: Defaults to the latest stable official **Debian 13 (Trixie)** image. Switch distro tabs across **Debian**, **Rocky Linux**, **Ubuntu**, **Arch Linux**, **Fedora**, **Custom**, or switch to **Bootable Disk** to boot an existing volume. Official images ship with PKU mirrors, campus NTP, and cloud tuning pre-configured — see [Official & Custom Images](/en/getting-started/images).
3. **Storage**: System Disk defaults to `SSD` (keep **Delete with instance** checked unless you intend to reuse the root disk later). Click **+ Add Data Disk** if you also want an attached `HDD` data volume.

Click **Next** to continue.

![Create Instance Step 1: Compute & Disk](../../assets/en/create-step1-compute.png)

### Step 2: Network

Choose networking and firewall rules in **2. Network**:

- **Campus Network** (recommended for most users): Select either `pku-new` or `pku` (single-select). Your VM receives a campus IPv4/IPv6 address directly reachable via SSH from inside PKU.
- **Project Networks**: Switch here if you want to attach the instance to a private VPC you created — see [Campus Network & VPC](/en/networking/private-network).
- **Security Groups**: The `default` security group is selected automatically. See [Security Groups](/en/networking/security-group) to configure custom port rules.

Click **Next** to continue.

![Create Instance Step 2: Network](../../assets/en/create-step2-network.png)

### Step 3: Access

Finalize instance naming and authentication in **3. Access**:

1. **Instance Name**: A memorable DNS-safe name (e.g., `silver-gibbon-98`) is prefilled automatically — keep it, click the dice icon to regenerate, or type your own name.
2. **Auth**: **SSH Key** is recommended. If you have not imported a key yet, click **+ Import Key** right here and paste the `.pub` public key from Step 1. Password authentication and optional **Cloud-Init** user data are also available.
3. Review the **Summary** panel and quota bars on the right, then click **Create Instance**.

![Create Instance Step 3: Access](../../assets/en/create-step3-access.png)

Wait a few seconds until the instance status becomes **ACTIVE**.

## 4. Connect via SSH

Click the instance name to open its **Details** page and copy its campus IPv4 address (e.g., `10.129.x.x`) from the **Network** card.

![Instance Details Page](../../assets/en/instance-detail.png)

Connect from your local terminal:

```bash
ssh <username>@<ip-address>
```

Default usernames for official CLab images:

| Distribution | Default Username |
| ------------ | ---------------- |
| Debian       | `debian`         |
| Rocky Linux  | `rocky`          |
| Ubuntu       | `ubuntu`         |
| Arch Linux   | `arch`           |
| Fedora       | `fedora`         |

Type `yes` to trust the SSH host key fingerprint on first connection. If SSH fails or you need out-of-band access, click **Console** in the top-right corner of the instance page to open the embedded noVNC console.

::: tip Adding Extra SSH Keys
You can select one SSH key when launching an instance. To allow additional devices, log in and append extra `.pub` lines to `~/.ssh/authorized_keys` (keep existing ownership and `0600` permissions).
:::

## 5. Authenticating with the PKU Gateway

Official CLab images already point at `mirrors.pku.edu.cn`, so `apt` / `dnf` / `pacman` work **without gateway login**.

If your VM needs external internet access (GitHub, PyPI, Docker Hub, VS Code Remote Server, etc.), authenticate with the PKU ITS gateway from inside the VM.

### Option A: Using `clabcli` (Recommended)

Install `clab-guest-tools` to get the `clabcli` utility:

**Debian / Ubuntu:**

```bash
codename=$(. /etc/os-release && echo "${VERSION_CODENAME}")
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key -o /etc/apt/keyrings/lcpu.asc
echo "deb [signed-by=/etc/apt/keyrings/lcpu.asc] https://git.pku.edu.cn/api/packages/lcpu/debian ${codename} main" | sudo tee /etc/apt/sources.list.d/lcpu.list
sudo apt update && sudo apt install -y clab-guest-tools
```

**Rocky Linux:**

```bash
sudo curl -fsSL -o /etc/yum.repos.d/lcpu.repo "https://git.pku.edu.cn/api/packages/lcpu/rpm/el$(rpm -E %{rhel}).repo"
sudo dnf install -y clab-guest-tools
```

Then connect or disconnect from the gateway (password input is hidden):

```bash
clabcli connect
clabcli disconnect
```

### Option B: Standalone Python Script

Save the following script as `login.py` and run `python3 login.py` (uses only Python's standard library):

```python
#!/usr/bin/env python3
import getpass
import urllib.parse
import urllib.request

username = input("PKU ID / Username: ")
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

## 6. Transferring Files with `scp`

Use `scp` to copy files or directories between your local machine and your VM:

```bash
# Upload a file to your VM's home directory (keep the trailing colon)
scp test.cpp debian@10.129.x.x:

# Upload a directory recursively
scp -r ./project debian@10.129.x.x:~/project

# Download a file or directory to your current local folder
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
