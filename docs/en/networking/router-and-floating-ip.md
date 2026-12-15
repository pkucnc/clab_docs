---
title: Routers and Floating IPs
---

# Routers and Floating IPs

Inside a private VPC, a router connects private subnets to the campus external network, and a floating IP maps a campus IP address directly to a private instance.

## Manage Routers

Open **Network → Routers** to view routers, external gateway IPs, and attached subnets.

![Routers Page](../../assets/en/routers.png)

- If you checked **Attach external router** in **Create VPC**, the router and subnet link are created automatically.
- Click **+ Create Router** to create a router manually and pick an external network (`pku-new` recommended).
- Click **Attach Subnet** on a router row to connect additional private subnets.

Personal projects default to 1 router and 1 floating IP. Multiple private subnets can share a single router.

## Allocate and Associate a Floating IP

Open **Network → Floating IPs**:

![Floating IPs Page](../../assets/en/floating-ips.png)

1. Click **+ Allocate IP** and pick the same external network as your router (typically `pku-new`).
2. Find the **Unassigned** floating IP and click **Associate**.
3. Select the target VPC instance's port and confirm.

Connect directly from campus using the floating IP:

```bash
ssh debian@<floating-ip>
```

Click **Disassociate** before moving the IP to another VM, and delete unused floating IPs to free quota.
