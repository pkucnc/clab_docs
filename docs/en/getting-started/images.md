---
title: Official & Custom Images
---

# Official & Custom Images

CLab operates an automated image-building pipeline that rebuilds, smoke-tests, audits, and publishes official `raw` cloud images every week so new instances boot fast and work out of the box on campus.

## Official Image Catalog

Choose from the following actively maintained official images when launching an instance:

| Category    | Images                                                                     | Default SSH User | Pre-configured PKU Mirror  |
| ----------- | -------------------------------------------------------------------------- | ---------------- | -------------------------- |
| Debian      | `Debian 13 (Trixie)` (default), `Debian 12 (Bookworm)`, `Debian Sid`       | `debian`         | Yes (`mirrors.pku.edu.cn`) |
| Rocky Linux | `Rocky Linux 10`, `Rocky Linux 9`, `Rocky Linux 8`                         | `rocky`          | Yes (`mirrors.pku.edu.cn`) |
| Ubuntu      | `Ubuntu 26.10`, `Ubuntu 26.04 LTS`, `Ubuntu 24.04 LTS`, `Ubuntu 22.04 LTS` | `ubuntu`         | Yes (`mirrors.pku.edu.cn`) |
| Arch Linux  | `Arch Linux` (rolling latest)                                              | `arch`           | Yes (`mirrors.pku.edu.cn`) |
| Fedora      | `Fedora 45`                                                                | `fedora`         | Upstream GeoIP metalink    |

::: tip Why Official Images?
All official images are stored in `raw` format with UEFI/Q35 + `virtio-scsi` metadata, enabling fast copy-on-write volume provisioning and optimal disk/network throughput.
:::

## Pre-configured Out of the Box

Instances launched from official CLab images require **zero manual setup** for campus infrastructure and common Linux tuning:

- **PKU Campus Package Mirrors**: Debian (including security updates), Ubuntu, Rocky Linux (including EPEL), and Arch Linux are pre-configured to use `mirrors.pku.edu.cn`, allowing high-speed package updates without ITS gateway login. (Fedora keeps its default upstream GeoIP metalink because Fedora is not hosted on `mirrors.pku.edu.cn`.)
- **Campus NTP & Timezone**: `chrony` is enabled and synced against PKU campus NTP servers (`162.105.129.88` and `162.105.129.122`), with timezone set to `Asia/Singapore` (UTC+8).
- **Automatic DNS**: Campus DNS (`162.105.129.122`) is delivered via Neutron/OVN DHCP, with passive `systemd-resolved` fallback (`162.105.129.122`, `162.105.129.88`) where applicable.
- **Cloud & Performance Defaults**:
  - `qemu-guest-agent` pre-installed and enabled (`os_require_quiesce=true`) for graceful shutdowns and consistent backups;
  - TCP `BBR` + `fq` enabled, and raised `inotify` limits (`fs.inotify.max_user_watches=524288`, `max_user_instances=1024`) for IDEs and dev watchers;
  - `/tmp` mounted on `tmpfs` and `fstrim.timer` enabled for automatic discard;
  - SELinux disabled (`selinux=0`) on Rocky Linux and Fedora to minimize container/lab permission friction;
  - `UseDNS no` in `sshd` and serial console (`console=ttyS0`) enabled for clean console logs.
- **Weekly Rebuilds & Clean Sealing**: Every image is rebuilt weekly with up-to-date security patches and sealed offline via `virt-sysprep` so every new VM generates its own fresh `/etc/machine-id` and SSH host keys on first boot.

## Uploading Custom Images

If you need a specialized OS or custom kernel, navigate to **Compute → Images** in the left sidebar to manage your project's private images.

![Custom Images Page](../../assets/en/images.png)

Click **+ Upload Image**, specify the image name, disk format (`qcow2`, `raw`, `iso`, `vmdk`, `vdi`, etc.), minimum disk size, and select your local image file:

![Upload Image Modal](../../assets/en/images-upload-modal.png)

Once uploaded, your image appears under the **Custom** tab in Step 1 (**Boot Source**) of the **Create Instance** wizard.
