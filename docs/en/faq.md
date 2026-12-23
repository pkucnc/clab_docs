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

Idle instances may be archived automatically with volume data preserved; click **Unshelve** and confirm to start the instance again. Data belonging to graduated accounts may be removed after extended inactivity.

## Request Higher Quotas

Default personal project quotas are 4 vCPUs, 4 GiB RAM, 100 GiB SSD, 200 GiB HDD, 1 router, and 1 floating IP. Email `linuxclub@pku.edu.cn` for teaching or research quota adjustments.
