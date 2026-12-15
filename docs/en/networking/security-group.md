---
title: Security Groups
---

# Security Groups

A **Security Group** acts as a virtual stateful firewall attached to your instance's network interfaces, controlling allowed ingress and egress protocols, port ranges, and CIDR blocks.

## Default Security Group

Every project includes a `default` security group that is automatically selected when creating an instance. For stricter port exposure (for example, allowing only SSH `22`, HTTP `80`, and HTTPS `443`), create a dedicated security group.

## Creating Groups & Rules

Navigate to **Network → Security Groups**. The left pane lists your project's security groups and rule counts; the right pane displays all rules in the selected group.

![Security Groups Page](../../assets/en/security-groups.png)

### 1. Create a Security Group

Click **+ Create Group**, enter a name (e.g., `web-server`) and optional description, and confirm.

### 2. Add Ingress / Egress Rules

Select a group on the left and click **+ Add Rule** on the right panel:

- **Direction**: `Ingress` (incoming traffic to your VM) or `Egress` (outgoing traffic from your VM).
- **Ethertype**: `IPv4` or `IPv6`.
- **Protocol**: `tcp`, `udp`, `icmp`, or `any`.
- **From Port / To Port**: Single port (e.g., `80`–`80`) or port range (e.g., `8000`–`8080`) for TCP/UDP.
- **Remote CIDR**: Allowed source/destination CIDR (`0.0.0.0/0` for any IPv4, `::/0` for any IPv6, or a narrower campus prefix such as `10.0.0.0/8`).

Common ingress rule examples:

| Service | Direction | Ethertype | Protocol | Port Range  | Remote CIDR |
| ------- | --------- | --------- | -------- | ----------- | ----------- |
| SSH     | Ingress   | IPv4      | TCP      | `22`–`22`   | `0.0.0.0/0` |
| HTTP    | Ingress   | IPv4      | TCP      | `80`–`80`   | `0.0.0.0/0` |
| HTTPS   | Ingress   | IPv4      | TCP      | `443`–`443` | `0.0.0.0/0` |
| Ping    | Ingress   | IPv4      | ICMP     | All         | `0.0.0.0/0` |

## Applying Security Groups

Select one or more security groups in Step 2 (**2. Network → Security Groups**) of the **Create Instance** wizard (multiple groups are combined additively).
