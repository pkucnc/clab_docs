---
title: Images
---

# Images

## Official Images

| Distribution | Available Images                                                           | Default User |
| ------------ | -------------------------------------------------------------------------- | ------------ |
| Debian       | `Debian 13 (Trixie)` (default), `Debian 12 (Bookworm)`, `Debian Sid`       | `debian`     |
| Rocky Linux  | `Rocky Linux 10`, `Rocky Linux 9`, `Rocky Linux 8`                         | `rocky`      |
| Ubuntu       | `Ubuntu 26.10`, `Ubuntu 26.04 LTS`, `Ubuntu 24.04 LTS`, `Ubuntu 22.04 LTS` | `ubuntu`     |
| Arch Linux   | `Arch Linux`                                                               | `arch`       |
| Fedora       | `Fedora 45`                                                                | `fedora`     |

Official images preconfigure `mirrors.pku.edu.cn` (Fedora uses upstream mirrors directly), campus NTP, UTC+8 timezone, and [CLab Guest Tools](/en/getting-started/guest-tools).

## Upload a Custom Image

Go to **Compute → Images**:

![Custom Images](../../assets/en/images.png)

Click **+ Upload Image**, enter a name, select the OS distro and disk format (`raw`, `qcow2`, `iso`, `vmdk`, or `vhd`), and select your local image file:

![Upload Image Modal](../../assets/en/images-upload-modal.png)

Once uploaded, select **Custom Images** under **Boot Source** when creating an instance.
