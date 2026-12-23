---
title: Instances and Flavors
---

# Instances and Flavors

Open **Compute → Instances** to inspect and manage all virtual machines in your project. Both **Overview** and **Instances** support sorting by name, status, or creation time, pagination, and a consolidated action menu.

![Instances List Page](../../assets/en/instances-list.png)

## Power and Lifecycle Actions

The instances list and **Details** page provide the following controls:

![Instance Details Page](../../assets/en/instance-detail.png)

- **Start and Stop**: Power instances on or off. Stopping prompts for confirmation.
- **Reboot**: Choose **Soft Reboot** for a graceful OS reboot or **Hard Reboot** when the guest is unresponsive; both require confirmation.
- **Unarchive**: Idle instances may be automatically archived (`Archived`) while keeping all disks intact. Click **Unarchive** and confirm to start the instance again.
- **Resume**: Restores instances in `PAUSED` or `SUSPENDED` state.
- **Change Flavor (Resize)**: On `ACTIVE` or `SHUTOFF` instances, open **More actions → Resize** to change flavors across P, L, and E series within remaining quota. Once ready (`VERIFY_RESIZE`), click **Confirm Resize** to keep the new flavor or **Revert Resize** to roll back.
- **Online Password Reset**: On `ACTIVE` instances running `qemu-guest-agent` (preinstalled on all official images), open **More actions → Reset Password** to reset the image default admin password online without rebooting.
- **Lock and Unlock**: Open **More actions → Lock** (with an optional reason) to guard against accidental power, resize, rename, disk, interface, or delete actions. Locked instances show a lock icon next to their name (hover to view the reason); unlock to restore actions.
- **Rename**: Double-click an unlocked instance's name in the **Details** page header, type the new name, and click the checkmark (or press `Enter`).
- **Delete**: Requires typing the instance name to confirm. The root volume is deleted only if **Delete with instance** was enabled at creation; standalone data volumes remain intact.

## Web Console and Boot Log

When SSH is unavailable, click **Console** from Overview, Instances, or Instance Details to open the embedded VNC window:

![Floating noVNC Console Modal](../../assets/en/instance-console-modal.png)

The toolbar provides **Paste Text**, **Ctrl+Alt+Del** (with confirmation), **Fit** and **1:1** scaling, **Reboot** (with confirmation), **Reconnect**, **Pop out**, and fullscreen mode. Open **More actions (`⋯`) → Console Log** in the instance header to open the console log drawer (auto-scrolled to the latest lines, with manual refresh and copy) showing the last 200 lines of serial boot logs.

## Manage Security Groups, Volumes, and Interfaces

The instance page shows specifications, networking (interfaces and security groups), and storage (volumes) together on one clean view. Click any network or volume name to open its dedicated detail page:

- **Network & Security Groups**: In the **Network** section (or **More actions → Manage Interfaces**), click **Attach Interface** to attach a network or existing unassigned port, or detach unused interfaces. Manage security groups directly from the **Security Groups** footer bar (removal prompts for confirmation). Each instance can attach at most one campus network (`pku-new` or `pku`), and manual fixed IP selection applies only to private project networks.
- **Storage & Volumes**: In the **Storage** section (or **More actions → Manage Disks**), attach an existing volume or quick-create and attach a new one, detach non-root data disks, change volume class online, back up SSD volumes, or extend attached system and data disks online. Extending an attached disk displays a copyable in-guest grow command; see [Boot and Data Disks](/en/storage/advanced#grow-partitions-after-extend).

## SSH Keys

Open **Compute → SSH Keys** to view or remove imported public keys.

![SSH Keys Page](../../assets/en/keypairs.png)

Click **+ Import Key** to paste a `.pub` public key. Removing a key from the console does not affect existing instances.

![Import SSH Key Modal](../../assets/en/keypairs-import-modal.png)

## Flavor Specifications

CLab provides P, L, and E series flavors. All instances use persistent volumes for their system disk:

| Series   | Intended Use                     | Flavors (vCPU and RAM)                                                                                                                                               |
| -------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P-series | Daily learning and small apps    | `p1` (1C/1G), `p2` (2C/2G), `p3` (2C/4G), `p4` (4C/4G), `p5` (4C/8G), `p6` (8C/8G), `p7` (8C/16G), `p8` (12C/24G)                                                    |
| L-series | Course labs and medium workloads | `l1` (4C/8G), `l2` (8C/16G), `l3` (12C/24G), `l4` (12C/48G), `l5` (24C/48G), `l6` (24C/96G), `l7` (48C/96G), `l8` (48C/144G), `l9` (96C/192G)                        |
| E-series | Large memory and parallel tasks  | `e1` (8C/16G), `e2` (8C/32G), `e3` (16C/32G), `e4` (16C/64G), `e5` (32C/64G), `e6` (32C/128G), `e7` (64C/128G), `e8` (64C/256G), `e9` (128C/256G), `e10` (128C/512G) |

Standard personal projects default to 4 vCPU, 4 GiB RAM, 4 instances, 100 GiB SSD, and 200 GiB HDD. Flavors above remaining quota are marked _Exceeds quota_.
