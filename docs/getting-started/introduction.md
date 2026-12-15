---
title: 快速上手
---

# 快速上手

本指南介绍如何在新版控制台创建并连接您的第一台云主机。

::: tip 网络提示
使用 CLab 官方镜像时，系统已预配置校内镜像站 `mirrors.pku.edu.cn`，未登录网关即可安装和更新系统软件包。如需访问校外互联网，请在云主机内[登录校园网网关](#登录校园网网关)。
:::

## 准备 SSH 密钥

连接云主机需要使用终端与 SSH 客户端。Windows 用户可以使用系统自带的 [Windows Terminal](https://aka.ms/terminal)，macOS 和 Linux 用户可以直接使用系统终端。

新版控制台只支持导入本地公钥。如果您的电脑还没有 SSH 密钥对，请在终端执行以下命令生成 `ed25519` 密钥：

```bash
ssh-keygen -t ed25519
```

如果 `~/.ssh/id_ed25519.pub` 或 `~/.ssh/id_rsa.pub` 已经存在，请直接复用现有公钥，不要覆盖原有文件。执行以下命令查看并复制整行公钥内容：

```bash
cat ~/.ssh/id_ed25519.pub
```

## 登录控制台

访问 [https://clab.pku.edu.cn](https://clab.pku.edu.cn) 并通过北京大学统一身份认证登录。首次登录需要同意用户公约，随后等待约十秒完成项目初始化。

进入“概览”页面后，可以查看项目配额与实例列表。点击右上角“+ 创建云主机”按钮开始创建。

![控制台概览页面](../assets/zh/overview.png)

## 创建云主机

### 第一步：计算与存储

1. **规格**：默认选中 P 系列的 `p4`（4 核 4 GiB）。若剩余配额不足，可选择 `p1` 至 `p3`。右侧“配置摘要”会实时计算创建后的配额占用。完整规格见[实例管理与规格](/compute/instance-operations#实例规格)。
2. **启动源**：默认选中最新的稳定版官方镜像 `Debian 13 (Trixie)`。您可以按标签选择 Debian、Rocky Linux、Ubuntu、Arch Linux 或 Fedora 官方镜像，也可以切换至“自定义镜像”或“启动盘”。详见[镜像说明](/getting-started/images)。
3. **存储**：系统盘默认使用 SSD。建议保持勾选“随实例删除”，避免删除实例后遗留未使用的系统盘。如需额外容量，可以点击“+ 添加数据盘”附加 HDD 数据盘。

确认后点击“下一步”。

![创建云主机第一步：计算与存储](../assets/zh/create-step1-compute.png)

### 第二步：网络

- **校园网**：在 `pku-new` 和 `pku` 中任选一项。实例接入校园网后会直接获得校园网 IPv4 与 IPv6 地址，可在校内直接通过 SSH 访问。大多数单机使用场景选择校园网即可。
- **项目网络**：如需将实例接入已创建的私有 VPC，请切换至“项目网络”。详见[校园网与 VPC](/networking/private-network)。
- **安全组**：默认已勾选 `default` 安全组。自定义规则请参考[安全组](/networking/security-group)。

点击“下一步”进入登录设置。

![创建云主机第二步：网络](../assets/zh/create-step2-network.png)

### 第三步：登录

1. **名称**：系统会预填一个随机名称，您可以直接保留、点击右侧按钮重新生成或手动输入。
2. **登录方式**：推荐使用“SSH 密钥”。如尚未导入公钥，点击“+ 导入密钥”并粘贴本地 `.pub` 公钥内容即可。平台也支持密码登录与 `Cloud-Init` 脚本。
3. 核对右侧“配置摘要”后，点击“创建云主机”。

![创建云主机第三步：登录](../assets/zh/create-step3-access.png)

等待实例状态变为 `ACTIVE` 即可连接。

## 连接云主机

点击实例名称进入详情页面，复制“网络”卡片中的 IPv4 地址。

![云主机详情页面](../assets/zh/instance-detail.png)

在本地终端执行以下命令连接：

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

首次连接时输入 `yes` 确认主机指纹即可登录。如需为同一台云主机添加更多设备的公钥，登录后将其他 `.pub` 公钥逐行追加到 `~/.ssh/authorized_keys` 即可，不要更改该文件的属主和权限。

## 登录校园网网关

当云主机需要访问校外网络时，请在云主机内登录校园网网关。

### 使用 `clabcli`

安装 `clab-guest-tools` 后即可通过命令行连接网关。

Debian 和 Ubuntu：

```bash
codename=$(. /etc/os-release && echo "${VERSION_CODENAME}")
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key -o /etc/apt/keyrings/lcpu.asc
echo "deb [signed-by=/etc/apt/keyrings/lcpu.asc] https://git.pku.edu.cn/api/packages/lcpu/debian ${codename} main" | sudo tee /etc/apt/sources.list.d/lcpu.list
sudo apt update && sudo apt install -y clab-guest-tools
```

Rocky Linux：

```bash
sudo curl -fsSL -o /etc/yum.repos.d/lcpu.repo "https://git.pku.edu.cn/api/packages/lcpu/rpm/el$(rpm -E %{rhel}).repo"
sudo dnf install -y clab-guest-tools
```

连接与断开命令如下，输入密码时终端不会显示字符：

```bash
clabcli connect
clabcli disconnect
```

### 使用 Python 脚本

将以下脚本保存为 `login.py` 并运行 `python3 login.py`，脚本仅依赖 Python 标准库：

```python
#!/usr/bin/env python3
import getpass
import urllib.parse
import urllib.request

username = input("请输入学号或工号: ")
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

## 传输文件

可以使用 `scp` 在本地电脑与云主机之间传输文件或目录：

```bash
# 上传本地文件到云主机家目录，末尾冒号不可省略
scp test.cpp debian@10.129.x.x:

# 上传整个目录
scp -r ./project debian@10.129.x.x:~/project

# 下载远端文件或目录到本地当前目录
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
