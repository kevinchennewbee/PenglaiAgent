<p align="center">
  <img src="website/art/readme-hero-060.png" width="100%" alt="Penglai 蓬莱">
</p>

# Penglai · 蓬莱

> [!IMPORTANT]
> **蓬莱已于 2026 年 12 月 23 日停止维护。** 0.6.6 是最后一个版本，不再提供更新、安全修复和技术支持。正在使用的朋友请看[迁移与卸载](#迁移与卸载)。
>
> **Penglai is no longer maintained as of December 23, 2026.** 0.6.6 is the final release. If you still use it, see [Moving on](#moving-on).

[中文](#中文) · [English](#english) · [最后版本 / Final release](https://github.com/kevinchennewbee/PenglaiAgent/releases/tag/v0.6.6)

<a id="中文"></a>

## 中文

### 蓬莱是什么

蓬莱想让不懂终端的人，也能在自己的电脑上装好一个 AI Agent，并用微信、飞书叫得动它。

它最早是一个自托管的个人助手，从 0.5.0 起改为
[DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness)的桌面发行版：
DSH 负责 Agent 本身，蓬莱负责安装包、首次引导、更新、记忆、消息通道和本地语音。

### 为什么停下来

2026 年 9 月 23 日，蓬莱发布了 0.6.6。9 月 29 日，DeepSeek 发布了官方桌面版。

官方现在有自己的安装包和插件管理，也在做语音和飞书连接。蓬莱想补的那一段路，大部分已经有人在走，
而且比一个人维护得更快。继续维护，只会让用户停在一个更新更慢的版本上。

<a id="迁移与卸载"></a>

### 迁移与卸载

**建议不要继续长期使用 0.6.6。** 它内置的 Electron 43.6.0 和 DSH `0.1.7-alpha.2` 不会再得到更新。

1. **换到仍在维护的软件。** Apple 芯片 Mac 和 Windows 用户可以使用
   [DeepSeek Harness 官方版本](https://github.com/deepseek-ai/deepseek-harness)。
   蓬莱的会话、记忆和设置能否直接导入官方版，**没有验证过**。
2. **先备份。** 退出蓬莱，再复制下面的数据目录。备份里有 API Key 等凭据，不要发给别人。
   - macOS：`~/Library/Application Support/Penglai/`
   - Windows：`%LOCALAPPDATA%\Penglai\`
3. **卸载。** 默认卸载只移除应用和缓存，会保留用户数据和你自己的 Workspace。确认不再需要后，再手动删除数据目录。
4. **收回权限。** 到模型平台作废给蓬莱用过的 API Key，并在微信、飞书等平台解除机器人授权。

### 这个仓库还能用来做什么

代码按 [MIT 许可](LICENSE)保留，欢迎阅读、借用和 fork。fork 请换一个名称和图标，避免用户误以为是官方续作。

可能值得参考的部分：

| 目录 | 内容 |
| --- | --- |
| [`packages/im`](packages/im) 与 `packages/channel-*` | 微信、飞书、钉钉等聊天平台的接入 |
| [`packages/memory`](packages/memory) | 按 Workspace 隔离的记忆 |
| [`packages/asr`](packages/asr)、[`packages/moss-tts`](packages/moss-tts) | 本地语音识别与语音合成 |
| [`scripts`](scripts) | 安装包的构建、签名和发布后校验 |
| [`docs/decisions.md`](docs/decisions.md) | 每个重要决定和当时的理由 |

issue 和 PR 不再处理，安全报告也不再有人查看。

### 学到的三件事

1. **不要把对外部世界的假设写死。** 微信连接连续八个版本不可用，辅助更新连续四个版本失效，都是因为外面变了，而代码以为没变。
2. **能安装，不等于有人用。** 我们花了很多力气证明安装包可信，却很少去问用户第二天还会不会打开它。
3. **个人项目不必和平台走同一条路。** 平台会补上安装和界面，个人更适合做平台不会为之停下来的那一小块。

谢谢每一个下载、试用和反馈过蓬莱的人。

<a id="english"></a>

## English

### What Penglai was

Penglai set out to let people who don't use a terminal install an AI agent on
their own computer and reach it from the chat apps they already had.

It began as a self-hosted personal assistant. From 0.5.0 it became a desktop
distribution of [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness):
DSH was the agent, and Penglai supplied installers, guided setup, updates,
memory, messaging channels and local voice.

### Why it stopped

Penglai 0.6.6 shipped on September 23, 2026. DeepSeek released its official
desktop app on September 29. The official project now has its own installers and
plugin manager, and is building voice input and a Feishu connector. Most of the
gap Penglai filled is being closed, faster than one maintainer can follow.

<a id="moving-on"></a>

### Moving on

**Long-term use of 0.6.6 is not recommended.** Its bundled Electron 43.6.0 and
DSH `0.1.7-alpha.2` will not be updated.

1. **Switch to maintained software.** On Apple silicon and Windows, use the
   [official DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).
   Importing Penglai sessions, memory or settings into it has **not been tested**.
2. **Back up first.** Quit Penglai, then copy `~/Library/Application Support/Penglai/`
   on macOS or `%LOCALAPPDATA%\Penglai\` on Windows. These folders contain
   credentials; keep them private.
3. **Uninstall.** The default uninstall removes the app and cache but keeps user
   data and your Workspaces. Delete the data folder yourself once you no longer need it.
4. **Revoke access.** Revoke the API keys you gave Penglai and remove its bot
   authorizations in Weixin, Feishu and other chat platforms.

### Reusing the code

The source stays available under the [MIT license](LICENSE). Forks are welcome;
please use a different name and logo. Third-party dependencies keep their own
licenses. Issues, pull requests and security reports are no longer monitored.

To build from source, use Node `22.23.2` and pnpm `11.11.0`, and start with
[CONTRIBUTING.md](CONTRIBUTING.md).

## 最后版本存档 / Final release archive

仅供存档和校验，不建议新用户安装。For the record and for verification only; not recommended for new installs.

[Penglai 0.6.6](https://github.com/kevinchennewbee/PenglaiAgent/releases/tag/v0.6.6)
was built from `519a24be3702257bc7b0e0230d19fe3affd0a31b`.

| Platform | File | Bytes | SHA-256 |
| --- | --- | --- | --- |
| Apple silicon, macOS 13+ | [`Penglai_0.6.6_macos_aarch64.dmg`](https://github.com/kevinchennewbee/PenglaiAgent/releases/download/v0.6.6/Penglai_0.6.6_macos_aarch64.dmg) | 283,439,892 | `67bc660b3d5befd5bee202a7c4025bbac2e6340761b666737e5be43e696da12c` |
| Windows 10+ x64 | [`Penglai_0.6.6_windows_x64_setup.exe`](https://github.com/kevinchennewbee/PenglaiAgent/releases/download/v0.6.6/Penglai_0.6.6_windows_x64_setup.exe) | 365,164,936 | `8a2a801e1b1bb11a0ab4681a6165908dbef37d47f321ee443a7ffebc922042f8` |
| UnionTech UOS 20 LoongArch | [`Penglai_0.6.6_uos_loong64.deb`](https://github.com/kevinchennewbee/PenglaiAgent/releases/download/v0.6.6/Penglai_0.6.6_uos_loong64.deb) | 282,171,212 | `0c83c89a579112bb644b8ae472fda0ab5ce3eb05829cb158f09c526c70c9c406` |

这个版本不包含 Office/PDF 功能，也不附带 LibreOffice。macOS 安装包未经公证，Windows 安装包没有 Authenticode 签名，UOS 版本没有做过真机验收。
This version excludes Office/PDF features and LibreOffice. The macOS build is not notarized, the Windows build has no Authenticode signature, and the UOS build was never accepted on a real machine.

[发布说明 / Release notes](docs/RELEASE_NOTES_0.6.6.md) ·
[发布清单 / Publication manifest](docs/PUBLICATION_MANIFEST_0.6.6.md) ·
[安全说明 / Security](SECURITY.md)

---

Created by [Kevin Chen / 陈克文](https://github.com/kevinchennewbee), June to September 2026.
Built with DeepSeek Harness, Electron, SenseVoice, sherpa-onnx, MOSS-TTS-Nano, Mnemon, Lark SDK, openclaw-weixin and the work of many contributors. Early versions were built on [GenericAgent](https://github.com/lsdefine/GenericAgent).
