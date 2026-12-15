---
title: Campus Network & VPC
---

# Campus Network & VPC

CLab supports two networking models for your instances:

- **Campus Network**: Shared external campus networks (`pku-new` and `pku`, mutually exclusive single-select). Instances attached directly to a Campus Network receive a campus IPv4/IPv6 address and are directly reachable over SSH from inside PKU. **Recommended for most single-VM development and coursework.**
- **Project Networks (VPC)**: Private virtual networks isolated to your project — ideal for high-speed multi-VM clusters, distributed systems experiments, or routing multiple private machines behind a router and floating IP.

## One-Click Create VPC

Open **Network → Networks** in the left sidebar to inspect your project's private networks and subnets.

![Networks Page](../../assets/en/networks-vpc.png)

Click **+ Create VPC** to create a private network, IPv4/IPv6 subnet, and external router in one step:

![Create VPC Modal](../../assets/en/networks-create-vpc-modal.png)

Configure the fields and click **Create**:

- **VPC Name**: e.g., `demo-vpc`.
- **IPv4 CIDR**: Private subnet range, e.g., `192.168.10.0/24` or `192.168.100.0/24`.
- **IPv6 CIDR (Optional)**: Optional private IPv6 range, e.g., `fd00:100::/64`.
- **Attach external router**: Keep checked and pick an external network (`pku-new` recommended) so instances inside the VPC have outbound SNAT access to campus mirrors, NTP, and the ITS gateway.

## Adding Subnets

Click the **+ (Add Subnet)** action on an existing VPC row to attach additional IPv4 or IPv6 subnets.

## Attaching Instances to a VPC

During Step 2 (**2. Network**) of **Create Instance**, switch the toggle from **Campus Network** to **Project Networks** and select your VPC.

To reach a private VPC instance directly from the PKU campus network, associate a [Floating IP](/en/networking/router-and-floating-ip).
