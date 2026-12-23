---
title: Security Groups
---

# Security Groups

A security group is a virtual firewall applied to instance network interfaces to control allowed protocols, ports, and CIDR ranges.

## Default Security Group

Every project includes a `default` security group that is selected automatically during instance creation. Create a custom group if you want to restrict access to specific ports such as SSH, HTTP, and HTTPS.

## Create Groups and Rules

Open **Network → Security Groups**. The left pane lists your security groups, and the right pane displays rules for the selected group.

![Security Groups Page](../../assets/en/security-groups.png)

1. Click **+ Create Group**, enter a name (for example `web-server`) and optional description.
2. Select the group on the left, click **+ Add Rule** on the right, and configure:
   - **Direction**: `Ingress` for incoming traffic or `Egress` for outgoing traffic.
   - **Ethertype**: `IPv4` or `IPv6`.
   - **Protocol**: `tcp`, `udp`, `icmp`, or `any`.
   - **From Port and To Port**: Single port or port range for TCP and UDP.
   - **Remote CIDR**: Allowed prefix such as `0.0.0.0/0`, `::/0`, or a narrower prefix like `10.0.0.0/8`.

Common ingress rule examples:

| Service | Direction | Ethertype | Protocol | Port Range  | Remote CIDR |
| ------- | --------- | --------- | -------- | ----------- | ----------- |
| SSH     | Ingress   | IPv4      | TCP      | `22`–`22`   | `0.0.0.0/0` |
| HTTP    | Ingress   | IPv4      | TCP      | `80`–`80`   | `0.0.0.0/0` |
| HTTPS   | Ingress   | IPv4      | TCP      | `443`–`443` | `0.0.0.0/0` |
| Ping    | Ingress   | IPv4      | ICMP     | All         | `0.0.0.0/0` |

Select one or more security groups in Step 2 (**Network**) of **Create Instance**. For existing instances, add or remove security groups anytime from the **Security Groups** bar in the **Network** section on the instance page.
