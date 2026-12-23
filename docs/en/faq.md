---
title: FAQ
---

# FAQ

## Switch Console UI Version

Click **Switch to Old UI** or **Switch to New UI** in the top bar to switch between interfaces.

## SSH Login Fails

If you see `Permission denied (publickey)`, check:

1. **Username**: `debian` for Debian, `ubuntu` for Ubuntu, `rocky` for Rocky Linux, `arch` for Arch Linux, `fedora` for Fedora.
2. **Private key**: Ensure your local private key matches the public key imported during creation.
3. **Web console**: Open **Console** on the instance page to troubleshoot via VNC.

## Off-Campus Internet Access

Run `clabcli connect` inside the instance; see [Campus Network Gateway Login](/en/getting-started/introduction#campus-network-gateway-login).

## Reset Instance Password

For running official-image instances, open **More (`⋯`) → Reset Password** on the instance detail page or list to update the default account password online.

## Instance Shows "Archived"

Idle instances may be archived automatically with volume data preserved. Click **Unshelve** and confirm to start the instance again.

## Graduation Grace Period and Account Migration

When your PKU IAAA status becomes inactive, your account receives a **7-day console login grace period**:

- **Continuing at PKU (e.g., new student/postdoc ID)**: Start self-service migration from the console banner or `/migration` and sign in with your new active PKU ID to move your project, instances, and volumes. If the new ID already has an empty account, follow the page instructions to email `linuxclub@pku.edu.cn` first.
- **Graduating**: Export your files via SSH or `scp` within the 7-day grace period; after expiration, follow the login page instructions to email `linuxclub@pku.edu.cn`.

## Request Higher Quotas

Default personal project quotas are 4 vCPUs, 4 GiB RAM, 100 GiB SSD, 200 GiB HDD, 1 router, and 1 floating IP. Email `linuxclub@pku.edu.cn` for teaching or research quota adjustments.
