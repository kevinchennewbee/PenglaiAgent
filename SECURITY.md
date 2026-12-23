# Security Policy

> [!WARNING]
> **Penglai is no longer maintained (December 23, 2026).** No version receives
> security fixes, and vulnerability reports are not monitored. "Current" below
> only means the newest published version. Please migrate and revoke the
> credentials you gave Penglai; see [README](README.md#moving-on).
>
> **蓬莱已于 2026 年 12 月 23 日停止维护。** 所有版本都不再有安全修复，漏洞报告也不再有人查看。
> 下文的“当前版本”仅指最后发布的版本。请尽快迁移并收回授权，见 [README](README.md#迁移与卸载)。

Penglai 0.6.6 is the current **community-verified** immutable public desktop distribution. It uses the exact official DeepSeek Harness (DSH) `0.1.7-alpha.2` cohort and was built from `519a24be3702257bc7b0e0230d19fe3affd0a31b`. Exact public bytes and validation boundaries are recorded in [`docs/PUBLICATION_MANIFEST_0.6.6.md`](docs/PUBLICATION_MANIFEST_0.6.6.md). The full security contract lives in [`docs/SECURITY.md`](docs/SECURITY.md).

## Supported versions

| Version | Status |
| --- | --- |
| 0.6.6 | Current immutable public release |
| 0.6.5 | Historical immutable release |
| 0.6.3 | Historical immutable release |
| 0.6.2 | Historical immutable release |
| 0.6.1 | Historical immutable release |
| 0.6.0 | Historical immutable release |
| 0.5.12 | Historical immutable release; native Mac/Windows upgrades to 0.6.0 verified |
| 0.5.11 | Historical immutable release |
| 0.5.10 | Historical immutable release |
| 0.5.8 and 0.5.9 | Historical releases |
| Earlier 0.5.x | Historical releases; use the documented migration path |
| 0.4.1 and earlier | Unsupported; 0.5 does not silently import or delete old secrets or databases |

The 0.6.6 release contract requires ten files: three
installers (Apple Silicon, Windows x64, UnionTech UOS 20 LoongArch), signed
update metadata, SHA256SUMS, the release-set SBOM, third-party notices, and
the public source-export manifest. Intel Mac is excluded from 0.6.6. The
immutable 0.6.6 bytes were published and read back on 2026-09-23. The
published 0.6.5 and earlier immutable releases remain historical bytes; the
0.5.9 release contains only its three installers and its missing metadata is a
historical publication defect. Do not infer signed updater coverage for that
release from its installer availability.

## Trust tier

- macOS: ad-hoc sealed, **not notarized**, no Developer ID.
- Windows: **no Authenticode**. Native Windows checks used the hosted runner's existing security configuration; a default installation with Defender enabled was not verified.
- UOS LoongArch: Loongson Electron 31.7.7 / Chromium 126 and vendor Node 22.16.0. That train is not maintained and is **not** a Mac/Windows security-parity claim. Native UOS function remains `OWNER_POST_RELEASE`. MOSS-TTS cannot be enabled on LoongArch.
- Mac/Windows embed Node 22.23.2 and Electron 43.6.0 (Chromium 150).
- Penglai Ed25519 signatures protect installer and updater integrity. They are **not** Apple or Microsoft publisher trust. Signed updater coverage is Apple Silicon and Windows x64.
- First launch may show an OS reputation warning. Penglai will not tell users to turn off Gatekeeper or SmartScreen.
- There is **no silent auto-update**. Signed assisted upgrades require user confirmation.
- Production dependencies are checked against the official npm advisory registry in source CI. The patched `adm-zip` 0.6.1 override is also covered by a symlink-overwrite regression. Office/PDF and LibreOffice processing are excluded from this release.

## Secrets and local data

API keys, Weixin tokens, and Feishu App Secrets are stored only through the official DSH credentials seam in an app-private YAML file. The renderer never reads plaintext secrets.

On macOS the credentials directory/file use 0700/0600. On Windows they use a current-user ACL. A local process running as the same OS user may still read the YAML. That is an accepted boundary, not Keychain or hardware isolation.

0.4.1 credentials and databases are not read, imported, or deleted.

Official DSH 0.1.7-alpha.2 bundles a session-telemetry adapter and a configured DeepSeek
OTLP endpoint. Penglai does not operate that backend and does not rely only on
the adapter's default mode: the owned DSH child receives
`DSH_TELEMETRY_DISABLED=1` from a closed environment allowlist. DSH applies that
disable after profile patches and constructs no telemetry SDK provider or upload
pipeline.

## Instant messaging risk

`@penglai/im` is the only IM plugin. Eight platforms have connection entries.
Adapters cannot call a parallel Agent. `docs/0.5.7/LIVE_IM_MATRIX.md` preserves
historical account-test requirements; it does not establish current-version live
results. Current account journeys are claimed only with current evidence. Slack,
Telegram, and Discord do not fake QR.
WhatsApp is not displayed, supported, planned, or bundled in 0.6.6.

- Weixin: real QR login. The scanner is the only allowed identity unless the user expands the allowlist.
- Feishu: the official application-registration QR flow is used where available, with manual App ID/Secret setup as a fallback. Penglai does not host the application or invent a login QR.
- Both channels accept private text, supported images, files, and audio. Images use the official DSH image path; non-image bytes use Workspace/Session-scoped opaque artifacts. Group chat, video, and unsupported rich content are rejected before they reach the model.
- Route binding is explicit Workspace/Session. Focus, recency, or “any agent” guesses are not used.

QR payloads, chat bodies, and identities must never appear in Git, logs, diagnostics, evidence, or screenshots.

## Reporting a vulnerability

Reports are no longer accepted or monitored, and no fix will be published. If
you maintain a fork, publish your own reporting channel. If a credential used
with Penglai may have leaked, revoke it at the provider immediately. Do not
post secrets, QR images or chat text in a public issue.

## What this project will not claim

Penglai will not claim notarization, Authenticode, App Store trust, silent auto-update, zero-config Feishu, or “absolute security”.

## 中文

当前公开版本为不可变 Penglai 0.6.6，使用精确固定的官方 DSH `0.1.7-alpha.2`
cohort，安装包源码为 `519a24be3702257bc7b0e0230d19fe3affd0a31b`。
Apple Silicon 与 Windows x64 已完成全新安装、重启、完整安装态引导、第一方插件兼容和
默认卸载验证。从不可变 0.6.3、0.6.5 安装版升级到 0.6.6 并保留用户数据已通过。
Intel Mac 不是 0.6.6 安装目标。UOS 龙芯包身份、ABI、运行时、架构与闭包已验证，
真机安装、启动和功能仍为 `OWNER_POST_RELEASE`。

0.6.6 的正式发布包含十项完整附件，包括三个安装包、签名更新清单、校验和、
SBOM、第三方声明与 public export manifest，并已于 2026-09-23 完成不可变公网
字节回读。0.6.5 及更早版本保持不可变历史字节。
0.5.9 历史发布只有三个安装包，缺少元数据属于当时的发布缺陷；不能据此声称该版
签名更新链路完整。原有不可变附件未被修改。Windows 原生检查使用托管运行器现有
安全配置，尚未验证默认开启 Defender 的系统。

macOS 为社区 ad-hoc 签名、未公证；Windows 无 Authenticode。蓬莱 Ed25519
签名保护字节完整性，不等于 Apple 或 Microsoft 发布者认证。更新必须由用户确认。

密钥由官方 DSH 保存在应用私有 YAML 中，受文件权限或当前用户 ACL 保护；
这不是 Keychain 或硬件隔离，同一操作系统用户下的进程仍可能读取。蓬莱启动的
DSH 强制禁用官方遥测管线；模型调用仍会把任务需要的上下文发送给用户选择的
供应商。插件与 DSH 共享进程权限，签名目录不是操作系统沙箱。

外部模型与消息账号只报告实际执行的验证，无凭据自动检查不代表真实回复或消息
送达。WhatsApp 不展示、不支持、不捆绑。项目已停止维护，不再接收漏洞报告；
不要把密钥、扫码内容、私人消息或本地资料放进公开 issue。
