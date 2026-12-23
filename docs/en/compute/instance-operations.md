---
title: Instances and Flavors
---

# Instances and Flavors

Go to **Compute → Instances** and click any instance to open its detail page.

![Instances List](../../assets/en/instances-list.png)

## Instance Operations

Use the row menu (`⋯`) or the instance detail page to manage instances:

![Instance Detail](../../assets/en/instance-detail.png)

- **Start, Stop, and Reboot**: Supports soft and hard reboot.
- **Unshelve**: Restores an `Archived` instance with all volume data intact.
- **Resume**: Resumes a `PAUSED` or `SUSPENDED` instance.
- **Resize**: Adjust CPU and memory while `ACTIVE` or `SHUTOFF`. Click **Confirm Resize** to keep the new size, or **Revert Resize** to roll back.
- **Reset Password**: Online password reset for running official-image instances under **More (`⋯`)**.
- **Lock / Unlock**: Under **More (`⋯`)**, lock an instance (with an optional reason) to prevent accidental changes. Hover the lock icon next to the name to view the reason.
- **Rename**: Double-click the instance name on the detail page and confirm.
- **Delete**: Confirm by typing the instance name.

## Web Console and Console Log

Click **Console** to open the browser VNC console with paste, `Ctrl+Alt+Del`, Fit / 1:1 scaling, reboot, reconnect, new tab, and fullscreen controls.

![Web VNC Console](../../assets/en/instance-console-modal.png)

Open **More (`⋯`) → Console Log** on the detail page to view and copy the latest 200 lines of system output.

## Interfaces, Security Groups, and Volumes

- **Network**: Click **+ Attach Interface** to attach a network or unassigned port; click a network name to open its detail page. Add or remove security groups inline in the **Security Groups** footer.
- **Storage**: Click **+ Attach Volume** to attach an existing volume or create and attach a new one. Extend, retype, or detach volumes inline, or click a volume name to open its detail page.

## SSH Keys

Go to **Compute → SSH Keys** to view or delete imported public keys.

![SSH Keys](../../assets/en/keypairs.png)

Click **+ Import Key** and paste a `.pub` public key (an empty name auto-fills from the key comment).

![Import SSH Key Modal](../../assets/en/keypairs-import-modal.png)

## Flavors

| Series   | Use Case                      | CPU        | RAM        |
| -------- | ----------------------------- | ---------- | ---------- |
| P Series | Daily study and light apps    | 1–12 vCPU  | 1–24 GiB   |
| L Series | Coursework and medium tasks   | 4–96 vCPU  | 8–192 GiB  |
| E Series | High-memory and heavy compute | 8–128 vCPU | 16–512 GiB |

Default personal project quotas: 4 vCPUs, 4 GiB RAM, 4 instances, 100 GiB SSD, and 200 GiB HDD.
