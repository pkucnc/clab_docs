---
title: Instances & Flavors
---

# Instances & Flavors

Open **Compute → Instances** from the left sidebar to inspect and manage all virtual machines in your project.

![Instances List Page](../../assets/en/instances-list.png)

## Power & Lifecycle Actions

From the instances table or an instance's **Details** page, you can perform the following lifecycle actions:

![Instance Details Page](../../assets/en/instance-detail.png)

- **Start / Stop**: Cleanly power instances on or off (Stop prompts for confirmation to prevent accidental shutdowns).
- **Reboot**: Choose between **Soft Reboot** (graceful OS reboot) and **Hard Reboot** (power-cycle for unresponsive guests).
- **Unshelve**: Instances left idle for an extended period may be automatically shelved (`SHELVED` / `SHELVED_OFFLOADED`) to free compute capacity while keeping all disks intact. Click **Unshelve** to allocate compute resources and boot the VM back up.
- **Resume**: Unpauses or resumes instances in `PAUSED` or `SUSPENDED` state.
- **Delete**: Requires typing the exact instance name to confirm. The system disk is deleted only if **Delete with instance** was enabled at creation; standalone data disks are preserved.

::: warning Note on Resizing
In-place flavor resize is not exposed directly in the new console. To move a VM to a different flavor while keeping your system disk, [launch a new instance from its bootable volume](/en/storage/advanced#launching-an-instance-from-an-existing-bootable-disk) or temporarily switch to the legacy UI.
:::

## Embedded noVNC Console & Console Log

If you lose SSH connectivity (for example due to a misconfigured firewall or network config), click **Console** on Overview, Instances, or Instance Details to open the floating noVNC console modal:

![Floating noVNC Console Modal](../../assets/en/instance-console-modal.png)

The console toolbar provides:

- **Paste Text**: Send clipboard text to the guest as keystrokes;
- **Ctrl+Alt+Del**: Send the key combination to the VM;
- **Fit / 1:1**: Toggle viewport scaling or native pixel resolution;
- **Reboot / Reconnect**: Trigger a reboot or re-establish the VNC WebSocket;
- **Pop out / Fullscreen**: Open the console in a full browser tab or fullscreen view.

Switch to the **Console Log** tab on the Instance Details page to inspect serial boot logs (`console=ttyS0` is enabled on all official CLab images).

## Attaching & Detaching Volumes

Open the **Volumes** tab on an instance's detail page to **Attach** available volumes or **Detach** non-root data disks. See [Advanced Storage](/en/storage/advanced) for formatting and mounting disks inside Linux.

## Managing SSH Keys

Navigate to **Compute → SSH Keys** to inspect imported public keys and fingerprints, or delete keys you no longer need.

![SSH Keys Page](../../assets/en/keypairs.png)

Click **+ Import Key** to register a new `.pub` public key. Removing a key from the console does **not** remove it from `~/.ssh/authorized_keys` inside already-created instances.

![Import SSH Key Modal](../../assets/en/keypairs-import-modal.png)

## Flavor Specifications

CLab provides 27 public diskless (`Disk=0`) flavors across three pools — all instances boot from persistent Cinder volumes:

| Series                 | Target Workload                                       | Available Flavors (vCPU / RAM)                                                                                                                                       |
| ---------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **P-series** (default) | Playgrounds: daily learning, coursework, web services | `p1` (1C/1G), `p2` (2C/2G), `p3` (2C/4G), `p4` (4C/4G), `p5` (4C/8G), `p6` (8C/8G), `p7` (8C/16G), `p8` (12C/24G)                                                    |
| **L-series**           | Labs & Courses: compilation, medium parallel tasks    | `l1` (4C/8G), `l2` (8C/16G), `l3` (12C/24G), `l4` (12C/48G), `l5` (24C/48G), `l6` (24C/96G), `l7` (48C/96G), `l8` (48C/144G), `l9` (96C/192G)                        |
| **E-series**           | Elite Computing: large-memory & high-core research    | `e1` (8C/16G), `e2` (8C/32G), `e3` (16C/32G), `e4` (16C/64G), `e5` (32C/64G), `e6` (32C/128G), `e7` (64C/128G), `e8` (64C/256G), `e9` (128C/256G), `e10` (128C/512G) |

::: tip Default Project Quota
Standard personal projects start with **4 vCPU / 4 GiB RAM / 4 instances / 100 GiB SSD / 200 GiB HDD**. Flavors exceeding your remaining quota are dimmed and labeled _Exceeds quota_ during creation.
:::
