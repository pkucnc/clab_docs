---
title: Images
---

# Images

CLab rebuilds official cloud images weekly so new instances launch with current updates and campus defaults already configured. In **Create Instance**, official images are ordered by recommended track and labeled with channel badges such as `LTS`, `Stable`, or `Rolling`.

## Official Images

| Category    | Available Images                                                           | Username | Pre-configured Mirror     |
| ----------- | -------------------------------------------------------------------------- | -------- | ------------------------- |
| Debian      | `Debian 13 (Trixie)` (default), `Debian 12 (Bookworm)`, `Debian Sid`       | `debian` | `mirrors.pku.edu.cn`      |
| Rocky Linux | `Rocky Linux 10`, `Rocky Linux 9`, `Rocky Linux 8`                         | `rocky`  | `mirrors.pku.edu.cn`      |
| Ubuntu      | `Ubuntu 26.10`, `Ubuntu 26.04 LTS`, `Ubuntu 24.04 LTS`, `Ubuntu 22.04 LTS` | `ubuntu` | `mirrors.pku.edu.cn`      |
| Arch Linux  | `Arch Linux`                                                               | `arch`   | `mirrors.pku.edu.cn`      |
| Fedora      | `Fedora 45`                                                                | `fedora` | Official upstream mirrors |

## Pre-configured Defaults

Instances created from these official images include the following settings out of the box:

- **PKU package mirrors**: Debian, Ubuntu, Rocky Linux, and Arch Linux point to `mirrors.pku.edu.cn` so system packages install and update without gateway login. Fedora keeps upstream mirrors because it is not hosted on `mirrors.pku.edu.cn`.
- **Campus NTP and timezone**: `chrony` is enabled against PKU NTP servers (`162.105.129.88` and `162.105.129.122`) with timezone set to UTC+8 (`Asia/Singapore`).
- **DNS**: Campus DNS is assigned automatically over DHCP.
- **Preinstalled guest tools**: `clab-guest-tools` is preinstalled so `clabcli` and cluster login notices work out of the box; see [CLab Guest Tools](/en/getting-started/guest-tools).
- **System defaults**: Guest agent is installed and `/tmp` is mounted in memory; SELinux is disabled on Rocky Linux and Fedora to avoid container and lab permission issues; images are rebuilt weekly with fresh updates and generate unique host identities and SSH host keys on first boot.

## Upload a Custom Image

Open **Compute → Images** in the sidebar to manage your project's private images.

![Custom Images Page](../../assets/en/images.png)

Click **+ Upload Image**, enter a name, pick the disk format (defaults to `raw`; supports `raw`, `qcow2`, `iso`, `vmdk`, and `vhd`), and select your image file:

![Upload Image Modal](../../assets/en/images-upload-modal.png)

After upload completes, select the image under **Boot Source → Custom** in Step 1 of **Create Instance**.
