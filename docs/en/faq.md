---
title: FAQ
---

# FAQ

## Switching Between New and Legacy Console

Click **Switch to Old UI** in the new console header to return to the legacy interface, or click **Switch to New UI** in the legacy header to switch back. Both interfaces share the same login session and resources, preserve supported routes when switching, and do not affect running instances or data.

## Package Mirrors and NTP on Official Images

Current official images (Debian, Ubuntu, Rocky Linux, and Arch Linux) come pre-configured with `mirrors.pku.edu.cn` and campus NTP, so system packages update and install without gateway login. Fedora keeps upstream mirrors. See [Images](/en/getting-started/images).

## SSH Authentication Failure

If SSH returns `Permission denied (publickey)`, check the following:

1. **Username**: Use `debian`, `ubuntu`, `rocky`, `arch`, or `fedora` rather than `root`.
2. **Matching key**: Verify that your local private key matches the public key selected when launching the VM.
3. **Fallback access**: Click **Console** on the instance page to open the web VNC console and inspect SSH settings.

## External Internet Access

Instances connected to the campus network or an external router can reach campus services (`mirrors.pku.edu.cn` and campus NTP) immediately. To access external sites such as GitHub, PyPI, or Docker Hub, [authenticate with the PKU gateway](/en/getting-started/introduction#pku-gateway-authentication) inside the VM.

## Resetting Instance Password

On `ACTIVE` instances with `qemu-guest-agent` running (enabled by default on official CLab images), open **More actions → Reset Password** from the instance list or detail page to reset the image default admin user password online without rebooting.

## Archived Instances

Idle instances may be automatically archived (`Archived`) to release unused compute capacity while keeping all disk data intact. Open **Compute → Instances** or the instance detail page, click **Unarchive**, and confirm to start the instance again.

## Post-Graduation Grace Period and Self-Service Account Migration

When your PKU IAAA status changes from enrolled to non-enrolled, CLab provides a **7-day temporary console login window** (displayed as a countdown banner in the console).

- **Continuing at PKU (for example, undergraduate to graduate or postdoc)**: Open `/migration` (or follow the console banner) to migrate your existing project, instances, and volumes in place to your new active PKU IAAA ID (matching name required). If the new ID already has an empty CLab account, follow the prompt to email `linuxclub@pku.edu.cn` from your new PKU email to clear the conflict first.
- **Graduating and exporting data**: Export your files via SSH or `scp` within the 7-day grace window. After the grace window expires, follow the instructions on the sign-in error page to email `linuxclub@pku.edu.cn` for file retrieval.

## Terms of Use Updates

When the CLab Terms of Use are updated, signing in redirects to `/eula`, where you can switch between **Full Text** and **Diff** views before clicking **Accept and Continue**.

## Volume Snapshots and Backups

Volume snapshots are disabled platform-wide (quota 0). Use SSD volume backups instead; see [Backups and Restore](/en/storage/volume-snapshots-and-backups).

## Import-Only SSH Keys

To keep private keys off the server, the new console only imports public keys. Generate a keypair locally with `ssh-keygen -t ecdsa -b 521` and upload the `.pub` public key.

## Quota Limits

Personal projects default to 4 vCPU, 4 GiB RAM, 100 GiB SSD, 200 GiB HDD, 1 router, and 1 floating IP. Contact the LCPU operations team if your course or research project requires higher quotas.
