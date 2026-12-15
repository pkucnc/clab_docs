---
title: CLab Guest Tools
---

# CLab Guest Tools

`clab-guest-tools` 是面向 CLab 云主机的命令行与系统通知工具集，提供网关认证、远程桌面配置与集群公告提醒功能。新版 CLab 官方镜像已默认预装该工具包。

项目源码位于 [git.pku.edu.cn/lcpu/clab-guest-tools](https://git.pku.edu.cn/lcpu/clab-guest-tools)。

## 常用命令

### 校园网网关（`clabcli`）

连接网关时终端不会回显密码，输入完毕后按回车即可：

```bash
clabcli connect              # 连接校园网网关（默认免费地址段）
clabcli connect --iprange fee  # 连接收费地址段
clabcli status               # 检查校内与外网连通性
clabcli disconnect           # 断开当前网关连接
clabcli disconnect --all     # 断开当前账号的全部网关连接
```

### 远程桌面（`clabcli desktop`）

用于一键配置基于 ShadowDesk 的远程桌面环境：

```bash
clabcli desktop                  # 初始化或启动远程桌面
clabcli desktop --status         # 查看运行状态
clabcli desktop --reset-password # 重置访问密码
clabcli desktop --stop           # 停止远程桌面服务
```

### 集群通知（`clab-notify`）

登录 SSH 时会自动展示平台维护通知与公告。常用控制命令：

```bash
clab-notify --force   # 立即刷新并显示最新公告
clab-notify --mute    # 关闭登录提示（或创建 ~/.hushlogin）
clab-notify --unmute  # 恢复登录提示
```

## 在旧实例或自定义镜像中安装

如果您的云主机尚未安装 `clab-guest-tools`，可以通过系统包管理器直接安装并跟随系统更新。

### Debian 与 Ubuntu

```bash
sudo curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key \
  -o /usr/share/keyrings/clab-archive-keyring.asc
sudo tee /etc/apt/sources.list.d/clab.sources >/dev/null <<'EOF'
Types: deb
URIs: https://git.pku.edu.cn/api/packages/lcpu/debian
Suites: clab
Components: main
Signed-By: /usr/share/keyrings/clab-archive-keyring.asc
EOF
sudo apt-get update && sudo apt-get install -y clab-guest-tools
```

### Rocky Linux 与 Fedora

```bash
sudo tee /etc/yum.repos.d/clab.repo >/dev/null <<'EOF'
[clab]
name=PKU CLab Guest Tools (noarch)
baseurl=https://git.pku.edu.cn/api/packages/lcpu/rpm/noarch
enabled=1
gpgcheck=1
repo_gpgcheck=0
gpgkey=https://git.pku.edu.cn/api/packages/lcpu/rpm/repository.key
EOF
sudo dnf install -y clab-guest-tools
```

### Arch Linux

在 `/etc/pacman.conf` 末尾添加：

```ini
[clab]
SigLevel = Optional TrustAll
Server = https://git.pku.edu.cn/api/packages/lcpu/generic/arch-repo/latest
```

随后安装：

```bash
sudo pacman -Sy clab-guest-tools
```
