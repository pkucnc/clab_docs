---
title: Routers & Floating IPs
---

# Routers & Floating IPs

When instances run inside a private VPC (for example `192.168.10.0/24`):

- A **Router** connects private subnets to the external campus network (`pku-new` / `pku`) via SNAT so VMs can reach campus mirrors, NTP, and the internet after ITS login.
- A **Floating IP** is a campus IP address allocated from the external network pool that you can associate with any VPC instance port for direct inbound SSH or HTTP access from campus.

## Managing Routers

Navigate to **Network → Routers** to inspect your project's routers, external gateway IPs, and attached subnets.

![Routers Page](../../assets/en/routers.png)

- If you enabled **Attach external router** in **Create VPC**, your router and subnet interface are already configured automatically.
- To create a router manually, click **+ Create Router**, set a name, and select an external network (`pku-new` recommended).
- Click **Attach Subnet** on a router row to connect additional private subnets to the same external gateway.

::: tip Quota Note
Default personal quotas include **1 router** and **1 floating IP**. You can attach multiple private subnets to a single router to share outbound connectivity.
:::

## Allocating & Associating a Floating IP

Navigate to **Network → Floating IPs**:

![Floating IPs Page](../../assets/en/floating-ips.png)

1. Click **+ Allocate IP** and choose the external network matching your router's gateway (typically `pku-new`).
2. Locate the **Unassigned** floating IP and click **Associate**.
3. Pick the target VPC instance's port (e.g., `192.168.10.x`) and confirm.

Once associated, connect directly from the campus network using the floating IP:

```bash
ssh debian@<floating-ip>
```

Click **Disassociate** at any time to move the floating IP to another instance, or delete it to return it to the pool.
