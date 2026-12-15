---
title: Instances and Flavors
---

# Instances and Flavors

Open **Compute → Instances** to inspect and manage all virtual machines in your project.

![Instances List Page](../../assets/en/instances-list.png)

## Power and Lifecycle Actions

The instances list and **Details** page provide the following controls:

![Instance Details Page](../../assets/en/instance-detail.png)

- **Start and Stop**: Power instances on or off. Stopping prompts for confirmation.
- **Reboot**: Choose **Soft Reboot** for a graceful OS reboot or **Hard Reboot** when the guest is unresponsive.
- **Unshelve**: Idle instances may be automatically shelved (`SHELVED` or `SHELVED_OFFLOADED`) while keeping all disks intact. Click **Unshelve** to start the instance again.
- **Resume**: Restores instances in `PAUSED` or `SUSPENDED` state.
- **Delete**: Requires typing the instance name to confirm. The root volume is deleted only if **Delete with instance** was enabled at creation; standalone data volumes remain intact.

::: tip Changing Flavor
In-place resize is not available in the new console. To change a VM's flavor while keeping its root disk, [launch a new instance from its bootable disk](/en/storage/advanced#launch-from-an-existing-bootable-disk).
:::

## Web Console and Boot Log

When SSH is unavailable, click **Console** from Overview, Instances, or Instance Details to open the embedded VNC window:

![Floating noVNC Console Modal](../../assets/en/instance-console-modal.png)

The toolbar provides **Paste Text**, **Ctrl+Alt+Del**, **Fit** and **1:1** scaling, **Reboot**, **Reconnect**, **Pop out**, and fullscreen mode. Switch to **Console Log** on the instance page to view serial boot logs.

## Attach and Detach Volumes

Open the **Volumes** tab on an instance's detail page to attach available disks or detach non-root data disks. See [Boot and Data Disks](/en/storage/advanced) for formatting and mounting inside Linux.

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
