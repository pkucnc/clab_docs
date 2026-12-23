---
title: 快速上手
---

# 快速上手

## 准备 SSH 密钥

在本地终端生成 SSH 密钥对（如已有 `~/.ssh/id_ecdsa.pub`、`~/.ssh/id_ed25519.pub` 或 `~/.ssh/id_rsa.pub` 可直接复用）：

```bash
ssh-keygen -t ecdsa -b 521
cat ~/.ssh/id_ecdsa.pub
```

复制输出的整行公钥内容。

## 登录控制台

访问 [https://clab.pku.edu.cn](https://clab.pku.edu.cn) 并通过北京大学统一身份认证登录。首次登录同意用户条款后即进入“概览”页面。点击右上角“+ 创建云主机”开始创建。

![控制台概览页面](../assets/zh/overview.png)

## 创建云主机

### 1. 计算与存储

1. **规格**：按需选择 CPU 与内存规格（详见[实例规格](/compute/instance-operations#实例规格)），右侧“配置摘要”会实时显示配额占用。
2. **启动源**：默认选中最新稳定版官方镜像 `Debian 13 (Trixie)`，也可切换至其他发行版、“自定义镜像”或“启动盘”。
3. **存储**：选择系统盘类型（SSD 或 HDD）与容量，可勾选“随实例删除”或点击“+ 添加数据盘”。

![创建云主机第一步：计算与存储](../assets/zh/create-step1-compute.png)

### 2. 网络

- **校园网**：选择 `pku-new` 或 `pku`，实例将直接获得校内 IPv4 与 IPv6 地址。
- **项目网络**：切换至“项目网络”选择已有 VPC，或点击右上角链接前往创建。
- **安全组**：默认勾选 `default`，也可勾选自定义安全组。

![创建云主机第二步：网络](../assets/zh/create-step2-network.png)

### 3. 登录

1. **名称**：保留自动生成的名称，或手动修改。
2. **登录方式**：推荐使用“SSH 密钥”，点击“+ 导入密钥”粘贴本地 `.pub` 公钥即可（名称会自动从公钥注释填充）。也支持密码登录与 `Cloud-Init` 脚本。
3. 确认右侧“配置摘要”后点击“创建云主机”。

![创建云主机第三步：登录](../assets/zh/create-step3-access.png)

## 连接云主机

等待实例状态变为 `ACTIVE`，点击实例名称进入详情页，点击“网络”表中的 IPv4 地址即可复制。

![云主机详情页面](../assets/zh/instance-detail.png)

在本地终端连接：

```bash
ssh <用户名>@<IP地址>
```

官方镜像默认用户名：

| 发行版      | 默认用户名 |
| ----------- | ---------- |
| Debian      | `debian`   |
| Rocky Linux | `rocky`    |
| Ubuntu      | `ubuntu`   |
| Arch Linux  | `arch`     |
| Fedora      | `fedora`   |

如需添加其他设备公钥，登录后追加至 `~/.ssh/authorized_keys` 即可。

## 登录校园网网关

访问校外网络时，在云主机内使用预装的 `clabcli` 登录网关：

```bash
clabcli connect      # 连接校园网网关
clabcli status       # 检查连通性
clabcli disconnect   # 断开网关连接
```

未安装 `clabcli` 的实例可参考 [CLab Guest Tools](/getting-started/guest-tools) 安装，或运行以下脚本（`python3 login.py`）：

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

使用 `scp` 上传或下载文件：

```bash
scp test.cpp debian@10.129.x.x:
scp -r ./project debian@10.129.x.x:~/project
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
