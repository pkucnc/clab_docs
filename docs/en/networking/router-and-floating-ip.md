---
title: Routers and Floating IPs
---

# Routers and Floating IPs

Routers connect private VPC subnets to the campus network, and floating IPs map campus addresses to VPC instance ports.

## Routers

Go to **Network → Routers** to view routers, external gateway IPs, and attached subnets:

![Routers](../../assets/en/routers.png)

- Click **+ Create Router** to create a router and select an external network.
- Click any router row to open its detail page to rename it, attach or detach subnets, and set or clear its external gateway:

![Router Detail](../../assets/en/router-detail.png)

Default personal project quotas include 1 router and 1 floating IP; multiple private subnets can share one router.

## Floating IPs

Go to **Network → Floating IPs**:

![Floating IPs](../../assets/en/floating-ips.png)

1. Click **+ Allocate IP** and choose the same external network as your router.
2. Click **Associate** on an unassigned floating IP and select the target VPC instance port.
3. Connect from campus via the floating IP:

```bash
ssh debian@<floating-ip>
```

Click **Disassociate** to release the port binding, and delete unused floating IPs to free quota.
