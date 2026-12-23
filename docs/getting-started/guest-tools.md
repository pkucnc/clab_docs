---
title: CLab Guest Tools
---

# CLab Guest Tools

`clab-guest-tools` 已预装于官方镜像，提供校园网网关登录、远程桌面配置与平台公告功能。

## 校园网网关（`clabcli`）

```bash
clabcli connect                # 连接校园网网关（免费地址段）
clabcli connect --iprange fee  # 连接收费地址段
clabcli status                 # 检查连通性
clabcli disconnect             # 断开当前网关连接
clabcli disconnect --all       # 断开账号全部网关连接
```

## 远程桌面（`clabcli desktop`）

```bash
clabcli desktop                  # 初始化或启动远程桌面
clabcli desktop --status         # 查看运行状态
clabcli desktop --reset-password # 重置访问密码
clabcli desktop --stop           # 停止远程桌面服务
```

## 平台公告（`clab-notify`）

```bash
clab-notify --force   # 立即查看最新公告
clab-notify --mute    # 关闭登录提示（或创建 ~/.hushlogin）
clab-notify --unmute  # 恢复登录提示
```

## 安装与更新

官方镜像已配置对应软件源，直接执行更新命令即可升级；旧实例或自定义镜像可先配置软件源再安装。

### Debian 与 Ubuntu

配置软件源并安装：

```bash
sudo curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/debian/repository.key \
  -o /usr/share/keyrings/clab-archive-keyring.asc
sudo tee /etc/apt/sources.list.d/clab.sources >/dev/null <<'EOF'
Types: deb
URIs: https://git.pku.edu.cn/api/packages/lcpu/debian
Suites: clab
Components: main
Architectures: all
Signed-By: /usr/share/keyrings/clab-archive-keyring.asc
EOF
sudo apt-get update && sudo apt-get install -y clab-guest-tools
```

更新：

```bash
sudo apt-get update && sudo apt-get install --only-upgrade -y clab-guest-tools
```

### Rocky Linux 与 Fedora

配置软件源并安装：

```bash
sudo tee /etc/yum.repos.d/clab.repo >/dev/null <<'EOF'
[clab]
name=PKU CLab Guest Tools (noarch)
baseurl=https://git.pku.edu.cn/api/packages/lcpu/rpm/noarch
enabled=1
gpgcheck=1
repo_gpgcheck=1
gpgkey=https://git.pku.edu.cn/api/packages/lcpu/rpm/repository.key
EOF
sudo dnf install -y clab-guest-tools
```

更新：

```bash
sudo dnf upgrade -y clab-guest-tools
```

### Arch Linux

导入并信任软件源签名密钥（`2AF97ED740470EF61D2EC9C74899E4DBA8D05BC5`）：

```bash
curl -fsSL https://git.pku.edu.cn/api/packages/lcpu/arch/repository.key -o /tmp/clab-arch.key
sudo pacman-key --add /tmp/clab-arch.key
sudo pacman-key --lsign-key 2AF97ED740470EF61D2EC9C74899E4DBA8D05BC5
rm -f /tmp/clab-arch.key
```

在 `/etc/pacman.conf` 末尾添加软件源：

```ini
[clab]
SigLevel = Required
Server = https://git.pku.edu.cn/api/packages/lcpu/arch/clab/$arch
```

安装或更新：

```bash
sudo pacman -Sy clab-guest-tools
```
