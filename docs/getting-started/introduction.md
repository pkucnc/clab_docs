---
title: 快速上手
---

# 快速上手

云平台中最核心的资源是云主机（VM）。本文介绍如何使用新版 **CLab 控制台** 创建、连接并开始使用您的第一台云主机。

::: tip 提示
连接云主机后，如需访问校外互联网（例如安装 VS Code Server 或访问 GitHub），请在云主机内[登录校园网网关](#登录校园网网关)。使用 CLab 官方镜像安装系统软件包时，已预配置校内镜像站 `mirrors.pku.edu.cn`，**无需登录网关即可高速更新和安装软件包**。
:::

## 1. 本地客户端与 SSH 密钥准备

连接云主机需要一个终端与 SSH 客户端：

- **Windows**：推荐使用 [Windows Terminal](https://aka.ms/terminal)（Windows 11 已自带）。
- **macOS / Linux**：直接使用系统自带终端即可。

新版控制台采用**仅导入公钥**的方式管理 SSH 密钥（私钥始终保存在您自己的设备上，不会经过服务器）。如果您的设备尚未生成过 SSH 密钥对，在终端执行以下命令生成 `ed25519` 密钥：

```bash
ssh-keygen -t ed25519
```

::: tip 小贴士
用户目录在 Windows 中通常为 `C:\Users\<用户名>`，在 macOS/Linux 中为 `~`（`/Users/<用户名>` 或 `/home/<用户名>`）。如果您已有 `~/.ssh/id_ed25519.pub` 或 `~/.ssh/id_rsa.pub`，请直接使用现有公钥，不要覆盖原有密钥。
:::

查看并复制公钥内容（以 `ssh-ed25519` 或 `ssh-rsa` 开头的一整行）：

```bash
cat ~/.ssh/id_ed25519.pub
```

## 2. 登录控制台并查看配额

打开 [https://clab.pku.edu.cn](https://clab.pku.edu.cn) 并通过北京大学统一身份认证（IAAA）登录。首次登录请阅读并同意用户公约，等待约十秒完成项目初始化。

进入 **概览** 页面后，可以看到当前项目的资源配额（CPU、内存、云硬盘数量、HDD、SSD、总存储）以及现有云主机列表。点击右上角的 **+ 创建云主机** 按钮开始创建。

![控制台概览页面](../assets/zh/overview.png)

## 3. 三步创建云主机

### 步骤 1：计算与存储

在 **1. 计算与存储** 页面中配置规格、启动源和磁盘：

1. **规格**：默认选择 `P 系列`（Playgrounds）下的 `p4`（4 vCPU / 4 GiB，若剩余配额不足可选择 `p1`–`p3`）。点击不同标签可切换 `P 系列`、`L 系列` 与 `E 系列`，右侧 **配置摘要** 会实时显示创建后的配额占用情况。完整规格表请参考[实例管理与规格说明](/compute/instance-operations#实例规格说明)。
2. **启动源**：默认选中最新的稳定版官方镜像 **Debian 13 (Trixie)**。您可以按发行版标签选择 **Debian**、**Rocky Linux**、**Ubuntu**、**Arch Linux**、**Fedora** 或切换到 **自定义镜像** / **启动盘**。所有官方镜像均已预配置北大镜像源、校内 NTP 与常见优化，详见[官方镜像与自定义镜像](/getting-started/images)。
3. **存储**：系统盘默认使用 `SSD` 类型（建议保留勾选 **随实例删除**，避免删除实例后遗留孤立系统盘占用配额）。如需额外空间，可点击 **+ 添加数据盘** 挂载一块 `HDD` 数据盘。

确认无误后点击右下角 **下一步**。

![创建云主机第一步：计算与存储](../assets/zh/create-step1-compute.png)

### 步骤 2：网络

在 **2. 网络** 页面中选择网络与安全组：

- **校园网**（推荐大多数用户使用）：在 `pku-new` 与 `pku` 中任选其一（单选）。接入校园网的云主机将直接获得校园网 IPv4/IPv6 地址，可在校内直接通过 SSH 访问。
- **项目网络**：如果您已创建私有 VPC，可在此切换并接入自组网，详见[校园网与自组网（VPC）](/networking/private-network)。
- **安全组**：默认已勾选 `default` 安全组。如需自定义端口访问规则，请参考[安全组](/networking/security-group)。

点击 **下一步** 进入登录配置。

![创建云主机第二步：网络](../assets/zh/create-step2-network.png)

### 步骤 3：登录

在 **3. 登录** 页面中完成最后配置：

1. **名称**：系统会自动生成一个易于记忆的随机名称（如 `silver-gibbon-98`），您可以直接使用、点击骰子按钮重新生成，或自定义名称。
2. **登录方式**：推荐选择 **SSH 密钥**。如果尚未导入过公钥，直接点击 **+ 导入密钥**，将第 1 步复制的 `.pub` 公钥粘贴并保存即可。也可按需选择 **密码** 登录或在 **Cloud-Init** 中填写初始化脚本。
3. 核对右侧 **配置摘要** 与配额条无误后，点击 **创建云主机**。

![创建云主机第三步：登录](../assets/zh/create-step3-access.png)

稍等数十秒，实例状态变为 **ACTIVE** 即表示创建并启动完成。

## 4. 连接云主机

点击实例名称进入详情页，复制 **网络** 卡片中的校园网 IPv4 地址（如 `10.129.x.x`）。

![云主机详情页面](../assets/zh/instance-detail.png)

在本地终端中执行：

```bash
ssh <用户名>@<IP地址>
```

各官方镜像的默认登录用户名如下：

| 发行版      | 默认用户名 |
| ----------- | ---------- |
| Debian      | `debian`   |
| Rocky Linux | `rocky`    |
| Ubuntu      | `ubuntu`   |
| Arch Linux  | `arch`     |
| Fedora      | `fedora`   |

首次连接会提示确认主机指纹，输入 `yes` 回车即可进入系统。如果忘记配置 SSH 密钥或遇到网络问题，也可以点击详情页右上角的 **控制台** 按钮打开网页 VNC 控制台进行排查。

::: tip 添加多把 SSH 公钥
创建云主机时可绑定一把 SSH 密钥。如需允许其他设备登录，连接云主机后将额外的 `.pub` 公钥内容逐行追加到 `~/.ssh/authorized_keys`（请勿修改文件权限或使用 `sudo` 改变其属主）。
:::

## 5. 登录校园网网关

CLab 官方镜像已预配置校内镜像站 `mirrors.pku.edu.cn`，**未登录网关前即可高速使用 `apt` / `dnf` / `pacman` 安装系统软件**。

如果云主机需要访问校外互联网（例如 GitHub、PyPI、Docker Hub 或 VS Code Remote Server），需要在云主机内登录北大校园网网关。

### 方式一：使用 `clabcli`（推荐）

可按需安装 `clab-guest-tools` 以使用 `clabcli`：

**Debian / Ubuntu：**

```bash
codename=$(. /etc/os-release && echo "${VERSION_CODENAME}")
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key -o /etc/apt/keyrings/lcpu.asc
echo "deb [signed-by=/etc/apt/keyrings/lcpu.asc] https://git.pku.edu.cn/api/packages/lcpu/debian ${codename} main" | sudo tee /etc/apt/sources.list.d/lcpu.list
sudo apt update && sudo apt install -y clab-guest-tools
```

**Rocky Linux：**

```bash
sudo curl -fsSL -o /etc/yum.repos.d/lcpu.repo "https://git.pku.edu.cn/api/packages/lcpu/rpm/el$(rpm -E %{rhel}).repo"
sudo dnf install -y clab-guest-tools
```

安装完成后即可通过命令行连接或断开网关（输入密码时终端不会回显，输入完毕按回车即可）：

```bash
clabcli connect      # 连接网关
clabcli disconnect   # 断开网关
```

### 方式二：使用 Python 脚本

将以下脚本保存为 `login.py` 并运行 `python3 login.py`（仅依赖 Python 标准库，无需安装第三方包）：

```python
#!/usr/bin/env python3
import getpass
import urllib.parse
import urllib.request

username = input("请输入学号/工号: ")
password = getpass.getpass("请输入网关密码: ")

params = urllib.parse.urlencode(
    {
        "username": username,
        "password": password,
        "iprange": "free",
        "cmd": "open",
    }
)
req = urllib.request.Request(
    f"https://its4.pku.edu.cn/cas/ITSClient?{params}",
    method="POST",
    headers={"Content-Type": "application/x-www-form-urlencoded"},
)
with urllib.request.urlopen(req, timeout=15) as resp:
    print(resp.read().decode("utf-8", errors="replace"))
```

## 6. 传输文件

可以使用 `scp` 在本地电脑与云主机之间复制文件或目录：

```bash
# 上传本地文件到云主机家目录（注意末尾的冒号不可省略）
scp test.cpp debian@10.129.x.x:

# 上传整个目录
scp -r ./project debian@10.129.x.x:~/project

# 从云主机下载文件或目录到本地当前目录
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
