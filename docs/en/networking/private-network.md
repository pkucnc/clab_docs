---
title: Campus Network and VPC
---

# Campus Network and VPC

- **Campus Network**: Includes `pku-new` and `pku`. Instances receive direct campus IPv4 and IPv6 addresses reachable over SSH inside campus.
- **Project Network (VPC)**: Isolated private network for multi-instance internal traffic or routed outbound access.

## Create a VPC

Go to **Network → Networks**:

![Networks List](../../assets/en/networks-vpc.png)

Click **+ Create VPC** to create a private network, subnet, and router in one step:

![Create VPC Modal](../../assets/en/networks-create-vpc-modal.png)

- **VPC Name**: Keep the auto-generated name or enter your own.
- **IPv4 CIDR**: e.g. `192.168.100.0/24`.
- **IPv6 CIDR (optional)**: e.g. `fd00:100::/64`.
- **Attach External Router**: Check and select an external network (e.g. `pku-new`) to create and connect a router automatically.

## Manage Subnets, Routers, and Ports

Click any network row to open its detail page:

![Network Detail](../../assets/en/network-detail.png)

- **Rename**: Double-click the network name at the top.
- **Subnets**: Click **+ Add Subnet** to add an IPv4 or IPv6 subnet. Expand **Advanced Options** for DHCP, gateway IP, DNS, allocation pools, and host routes.
- **Routers**: Attach or detach routers and configure their external gateway.
- **Ports**: View instance and router port IPs and MAC addresses, or delete unassigned ports.

Select your VPC under **Project Networks** during instance creation, or attach it later on the instance detail page (private networks support specifying a fixed IP). To reach a VPC instance directly from campus, associate a [Floating IP](/en/networking/router-and-floating-ip).
