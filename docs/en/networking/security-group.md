---
title: Security Groups
---

# Security Groups

Security groups filter ingress and egress traffic on instance interfaces. Every project includes a `default` group.

## Create Groups and Rules

Go to **Network → Security Groups**:

![Security Groups](../../assets/en/security-groups.png)

1. Click **+ Create Group** and enter a name (or keep the auto-generated name) and optional description.
2. Select the group and click **+ Add Rule**. Pick a one-click preset (`SSH (22)`, `HTTP (80)`, `HTTPS (443)`, `ICMP`, `All TCP`) or specify direction, ethertype, protocol, port range, remote CIDR, and description.

Common ingress rules:

| Service | Direction | Ethertype | Protocol | Port Range  | CIDR        |
| ------- | --------- | --------- | -------- | ----------- | ----------- |
| SSH     | Ingress   | IPv4      | TCP      | `22`–`22`   | `0.0.0.0/0` |
| HTTP    | Ingress   | IPv4      | TCP      | `80`–`80`   | `0.0.0.0/0` |
| HTTPS   | Ingress   | IPv4      | TCP      | `443`–`443` | `0.0.0.0/0` |
| Ping    | Ingress   | IPv4      | ICMP     | All         | `0.0.0.0/0` |

Select security groups in Step 2 of instance creation, or add and remove them anytime in the **Security Groups** footer on the instance detail page.
