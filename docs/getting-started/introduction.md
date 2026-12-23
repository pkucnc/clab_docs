---
title: 快速上手
---

# 快速上手

## 准备 SSH 客户端与密钥

连接云主机需要终端与 SSH 客户端。Windows 推荐使用 [Windows Terminal](https://aka.ms/terminal)（Windows 11 已自带），macOS 与 Linux 使用系统自带终端即可。

接着准备 SSH 密钥对。如果用户目录的 `.ssh` 文件夹下已有 `id_ecdsa.pub`、`id_ed25519.pub` 或 `id_rsa.pub`，请直接复用现有公钥，**不要重新生成或覆盖**。

::: tip 用户目录位置
Windows 为 `C:\Users\<用户名>`，macOS 为 `/Users/<用户名>`，Linux 为 `/home/<用户名>`。
:::

如果尚未生成密钥，打开终端执行以下命令生成 ECDSA P-521 密钥对（若提示文件已存在询问是否覆盖，请选择否并复用原有密钥）：

```bash
ssh-keygen -t ecdsa -b 521
```

如果 Windows 提示找不到 `ssh-keygen`，请更新系统或安装免费版 [Xshell](https://www.netsarang.com/en/free-for-home-school/)。

查看并复制整行公钥内容：

```bash
cat ~/.ssh/id_ecdsa.pub
```

## 登录控制台

访问 [https://clab.pku.edu.cn](https://clab.pku.edu.cn) 并通过北京大学统一身份认证登录。首次登录同意用户条款并等待片刻初始化后，进入“概览”页面。点击右上角“+ 创建云主机”开始创建。

![控制台概览页面](../assets/zh/overview.png)

## 创建云主机

### 1. 计算与存储

1. **规格**：按需选择 CPU 与内存规格，通常选择 P 系列即可，详见[实例规格](/compute/instance-operations#实例规格)。
2. **启动源**：默认选中 `Debian 13 (Trixie)`，也可按需选择 Rocky Linux、Ubuntu、Arch Linux 或 Fedora。
3. **存储**：系统盘推荐使用 SSD，大容量数据盘推荐使用 HDD。

![创建云主机第一步：计算与存储](../assets/zh/create-step1-compute.png)

### 2. 网络

- **校园网**：选择 `pku-new` 或 `pku`，接入后可在校内直接通过 SSH 访问。
- **项目网络**：如需多台云主机内网互联，可选择已创建的私有 VPC，详见[校园网与 VPC](/networking/private-network)。
- **安全组**：默认勾选 `default`，自定义规则见[安全组](/networking/security-group)。

![创建云主机第二步：网络](../assets/zh/create-step2-network.png)

### 3. 登录

1. **名称**：保留自动生成的名称或自定义输入。
2. **登录方式**：推荐使用“SSH 密钥”，点击“+ 导入密钥”粘贴本地 `.pub` 公钥即可。也支持密码登录与 `Cloud-Init` 脚本。
3. 点击“创建云主机”完成创建。

![创建云主机第三步：登录](../assets/zh/create-step3-access.png)

## 连接云主机

等待实例状态变为 `ACTIVE`，点击实例名称进入详情页，点击“网络”表中的 IPv4 地址即可复制。

![云主机详情页面](../assets/zh/instance-detail.png)

在本地终端连接：

```bash
ssh <用户名>@<IP地址>
```

各官方镜像默认用户名：

| 发行版      | 默认用户名 |
| ----------- | ---------- |
| Debian      | `debian`   |
| Rocky Linux | `rocky`    |
| Ubuntu      | `ubuntu`   |
| Arch Linux  | `arch`     |
| Fedora      | `fedora`   |

首次连接输入 `yes` 确认主机指纹即可登录。如需为同一台云主机添加更多设备的公钥，登录后将其他 `.pub` 公钥逐行追加到 `~/.ssh/authorized_keys`（不要使用 `sudo`，也不要修改文件权限）。

## 登录校园网网关

访问校外网络时，在云主机内使用预装的 `clabcli` 登录校园网网关（输入密码时终端不显示字符，输入完成后按回车即可）：

```bash
clabcli connect      # 连接校园网网关
clabcli status       # 检查连通性
clabcli disconnect   # 断开网关连接
```

未安装 `clabcli` 的实例可参考 [CLab Guest Tools](/getting-started/guest-tools) 安装，或保存以下脚本为 `login.py` 并运行 `python3 login.py`：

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

使用 `scp` 在本地与云主机之间传输文件或目录（上传至家目录时末尾的 `:` 不可省略）：

```bash
# 上传本地文件或目录
scp test.cpp debian@10.129.x.x:
scp -r ./project debian@10.129.x.x:~/project

# 下载远端文件或目录到本地当前目录
scp debian@10.129.x.x:~/result.txt .
scp -r debian@10.129.x.x:~/output .
```
