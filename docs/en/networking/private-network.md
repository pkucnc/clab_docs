---
title: Campus Network and VPC
---

# Campus Network and VPC

CLab offers two networking options for instances:

- **Campus Network**: Shared campus networks (`pku-new` and `pku`). Each instance can attach at most one campus network, receiving campus IPv4 and IPv6 addresses reachable directly via SSH from campus. Recommended for most single-VM setups.
- **Project Networks (VPC)**: Private networks isolated to your project, suitable for multi-VM clusters or routing private instances behind a single router.

## Create a VPC

Open **Network → Networks** to view your project's private networks and subnets.

![Networks Page](../../assets/en/networks-vpc.png)

Click **+ Create VPC** to create a private network, subnet, and external router in one step:

![Create VPC Modal](../../assets/en/networks-create-vpc-modal.png)

Fill in the form and click **Create**:

- **VPC Name**: For example `demo-vpc`.
- **IPv4 CIDR**: Private subnet range, such as `192.168.10.0/24`.
- **IPv6 CIDR (Optional)**: Optional IPv6 subnet, such as `fd00:100::/64`.
- **Attach external router**: Keep checked and pick an external network (`pku-new` recommended) so instances can reach campus mirrors, NTP, and the gateway.

## Add Subnets and Attach Instances

Click the **+** icon on a network row to add extra IPv4 or IPv6 subnets. Deleting a subnet or network requires typing its name to confirm.

In Step 2 (**Network**) of **Create Instance**, switch to **Project Networks** to select your VPC. On existing instances, use the **Interfaces** card on the **Details** page to attach a private network (with optional fixed IP) or bind an existing unassigned port. To reach a private VPC instance directly from campus, associate a [Floating IP](/en/networking/router-and-floating-ip).
