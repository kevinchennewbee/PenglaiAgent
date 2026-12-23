# 决策日志

本文记录 2026-08-16 0.5.0 跨平台重基线后的当前决策。更早决策保留在 Git 历史；与 `PRODUCT_CONSTITUTION.md` 或下方更新决策冲突者自动失效。

状态：`ACCEPTED` 必须执行；`DEFERRED` 不进入本版；`REJECTED` 不得改名绕回；`SUPERSEDED` 仅作历史。

## Accepted

### D-001 — Penglai 是 DSH 发行版

- 状态：ACCEPTED
- 决定：official DSH 是产品本体；Penglai 提供安装、监管、引导、插件生态和可靠性。
- 后果：不得让 Electron 自制控制面、第二 Agent 或第二聊天 UI 成为产品核心。

### D-002 — DSH 是唯一 Agent/Web 核心

- 状态：ACCEPTED
- 决定：Agent、Workspace、Session、Turn、工具、审批、模型和基础 Web UI 均由 pinned official DSH 拥有。
- 后果：Penglai 只能经官方服务和 UI seams 组合能力。

### D-003 — official DSH Web 是主界面

- 状态：ACCEPTED
- 决定：bootstrap 完成后同一 BrowserWindow 加载经认证代理的 official DSH Web。
- 后果：恢复页只在异常时出现；installed E2E 看到恢复页即 FAIL。

### D-004 — BYOK 复用 DSH Pi/Models

- 状态：ACCEPTED
- 决定：provider/model 目录、发现、配置和默认模型使用 `dsh-llm-pi-ai`、official Models 和 agent-default-model。
- 后果：禁止 Penglai provider registry、HTTP gateway 或重复表单。

### D-005 — 0.5 secret 统一使用 official credentials-local

- 状态：ACCEPTED
- 决定：API key、微信 token、飞书 App Secret 均经 DSH `credentials` service，生产 provider 为 app-private `@deepseek-ai/dsh-credentials-local` YAML。
- 后果：renderer 不读回明文；macOS目录0700/文件0600，Windows当前用户ACL，原子写；Keychain/MemoryVault/env/SQLite不是生产fallback。

### D-006 — 所有增强能力都是 DSH 插件

- 状态：ACCEPTED
- 决定：微信、飞书、MOSS-TTS、ASR、Context、Memory、Budget、Companion通过host/client plugin和official slots/settings进入DSH。
- 后果：每个能力需 manifest、permissions、migration、compatibility、rollback 和 evidence。

### D-007 — 一个统一 `@penglai/im`

- 状态：ACCEPTED
- 决定：微信/飞书共享 adapter registry、binding、commands、causal router、SQLite、outbox 和 worker supervisor。
- 后果：adapter 只处理厂商协议，不碰 Agent。

### D-008 — IM 保留精确因果链

- 状态：ACCEPTED
- 决定：`MessageId → claimed Turn → durable final output → original route` 是外发硬前提。
- 后果：unknown/desktop/other route fail closed，不按时间或活跃 Session 广播。

### D-009 — Plugin Center 由 loader inventory 定义实际状态

- 状态：ACCEPTED
- 决定：UI 注册 DSH settings slot，host 管 catalog/transaction；actual state 读取 official loader inventory。
- 后果：0.5只管理app签入的离线受信包，无任意npm/Git URL。

### D-010 — 自包含 embedded runtime 与私有 DSH_HOME

- 状态：ACCEPTED
- 决定：Penglai.app 包含固定 Node、DSH closure、profile seed 和第一方插件；运行状态写 app-private DSH_HOME。
- 后果：生产无 PATH/repo fallback、无首次联网 npm install，不默认触碰 `~/.dsh`。

### D-011 — UI 与业务 RPC 只走 official seam

- 状态：ACCEPTED
- 决定：client modules、slots、settings/onboarding 与 Typert `Remote` 是首选。
- 后果：最小 overlay 需 exact version/checksum/ADR/regression；无 schema ad-hoc 管理 HTTP 端点必须移除。

### D-012 — 只保留 main

- 状态：ACCEPTED
- 决定：不创建 branch、worktree、PR 或 tag；清晰小提交普通 push main。
- 后果：push 前 pull --ff-only；未知 owner work 或分叉停线。

### D-013 — 大版本一次验收

- 状态：ACCEPTED
- 历史决定：Grok连续完成0.5的RC0–RC15；Codex最后对exact三平台release set独立验收一次。该三平台范围已被 D-054 的 Apple Silicon 首发决定取代。
- 后果：非账号硬门全绿前，不请求 Owner 反复输入 key、扫码或配置飞书。

### D-014 — 0.5 只做两渠道私聊文本（已取代）

- 状态：SUPERSEDED（D-041）
- 决定：旧“私聊文本only”由私聊text+voice取代。
- 后果：群聊、图片、普通文件、视频、富卡片仍在进入模型前确定性拒绝。

### D-015 — 微信采用官方 iLink 行为合同

- 状态：ACCEPTED
- 决定：固定 Tencent `@tencent-weixin/openclaw-weixin@2.4.6`/commit `cef0bfc390393f716903e16d50408118047f87e0` 作为协议参考，独立实现 QR、验证、redirect、getUpdates、send、recovery、logout。
- 后果：不引入 OpenClaw runtime；每请求生成正确 `X-WECHAT-UIN`；扫码者默认成为唯一允许身份。

### D-016 — 飞书基础连接不使用 Device Flow（已取代）

- 状态：SUPERSEDED（D-048）
- 决定：历史把企业 App ID/Secret 向导当作飞书默认路径，并禁止任何飞书二维码。
- 后果：由 D-048 改为官方 app/registration 一键扫码；用户 Device Flow 仍禁止。

### D-017 — 飞书固定 official SDK

- 状态：ACCEPTED
- 决定：固定 `@larksuiteoapi/node-sdk@1.73.3` 和官方 repo commit `af41737d1e9d0fdb08bdbbbe3019a7c64b3d9513`；接收使用 `WSClient`/`EventDispatcher`，发送使用 `Client`。0.5.12 从 1.73.0/`f54b49f` 升级：同一 1.73 线；1.73.3 把损坏的入站 WS 帧记错误日志，不再静默丢弃或变成未处理拒绝。npm `gitHead` 在 1.73.x 上是过期字段，不得当 pin。
- 后果：事件先在 3 秒内持久入队，再异步调用 DSH；不引入 `openclaw-lark` runtime。Malformed WS 帧由 SDK 记录后保持连接；Penglai 仍用 `autoReconnect` 与 `close({ force: true })`。

### D-018 — `/新建` 与所有 Turn 都使用 official DSH

- 状态：ACCEPTED
- 决定：命令通过 workspace/default-model/create/followup/resume 等 official API。
- 后果：不自建 session，不让模型解释控制命令。

### D-019 — evidence 从 runner 生成

- 状态：ACCEPTED
- 决定：acceptance registry 唯一定义 ID，聚合器读取真实 runner result。
- 后果：硬编码 PASS、缺 ID、旧 SHA、重复 ID、secret 或假 live 直接 FAIL。

### D-020 — alpha.3 是 IM Complete Local Candidate（已取代）

- 状态：SUPERSEDED（D-033）
- 决定：历史alpha.3目标由0.5.0跨平台公开候选取代。
- 后果：全部alpha artifact/evidence/READY作废。

### D-021 — alpha.3 采用 ad-hoc local candidate（已取代）

- 状态：SUPERSEDED（D-034）
- 决定：旧单机local candidate由三平台community-verified publication candidate取代。
- 后果：仍诚实记录ad-hoc/no notarization，但需完整三平台发行链。

### D-022 — exact release set 是唯一验收对象

- 状态：ACCEPTED
- 决定：private source/tree、public-export tree、三安装包、runtime manifests、signatures、SBOM/notices、native evidence和live nonce共同定义候选。
- 后果：冻结后任何源码、依赖、资源、配置或asset byte变化都作废对应候选并重跑受影响全链。

### D-023 — GitHub Actions 当前不可用

- 状态：ACCEPTED
- 决定：Actions quota不是硬门；使用本地Apple Silicon、Intel/Rosetta预验与native Windows/Intel runner的统一evidence协议。
- 后果：仍须`HEAD=origin/main`、dirty=false；translated/emulated不能冒充native。

### D-024 — 实际分发由用户授权

- 状态：ACCEPTED
- 决定：Grok/Codex只构建和验收private 0.5 publication candidate。
- 后果：Codex PASS前后都不会自动创建公开Release、上传、公告或推进channel；需要用户新的明确授权。

### D-025 — 旧 Keychain profile 显式迁移（已取代）

- 状态：SUPERSEDED（D-035）
- 决定：0.5不再迁移旧Keychain/profile；只读检测legacy generation并要求fresh配置。
- 后果：0.5不枚举、读取、复制或删除旧secret/data。

### D-026 — IM 控制面使用 Typert Remote

- 状态：ACCEPTED
- 决定：host service 继承 `TypertRemoteService`，方法以 `@Remote` 暴露，client 使用生成的 `TYPERT_REMOTE`。
- 后果：DTO 严格、无 secret-returning method；只有必要的短期 QR binary endpoint 可在 ADR 后保留，并须 same-origin/no-store/capability 保护。

### D-027 — 微信扫码者默认单人授权

- 状态：ACCEPTED
- 决定：confirmed 返回的 scanner identity 初始化 owner allowlist；其他身份 fail closed。
- 后果：扩大允许范围需在 DSH Web 中显式操作并留下非敏感审计。

### D-028 — 飞书只请求 0.5 最小权限

- 状态：ACCEPTED
- 决定：基础范围只包含私聊文本/audio接收、resource download、机器人文本/audio upload/send所需权限，订阅 `im.message.receive_v1`；群权限不为未来功能预取。
- 后果：Doctor 必须区分凭据、权限、事件订阅、应用发布和网络错误。

### D-029 — 渠道 worker 是插件生命周期的一部分

- 状态：ACCEPTED
- 决定：enabled 且 configured 的 adapter 由单一 supervisor 自动启动；disable/unload/logout 必须 abort、flush/标记 outbox 并清理 listener。
- 后果：不能依赖 `PENGLAI_IM_START_WORKERS` 决定产品是否工作。

### D-030 — Moss/TTS/ASR/Memory只留迁移台账（已取代）

- 状态：SUPERSEDED（D-041、D-042）
- 决定：旧台账项中的Voice/Context/Memory/Budget/Companion已进入0.5硬范围；任意第三方市场仍不实现。
- 后果：这些插件只有完整实现后才能显示，空卡和“即将可用”开关仍禁止。

### D-031 — Penglai 二次开发保持 DSH capability parity

- 状态：ACCEPTED
- 决定：Penglai 替换 product identity、默认中文 onboarding 并添加插件，但完整保留 official DSH light/dark/system、system 动态响应、zh/en、Models、Workspace、Session、conversation、tools、approvals、permissions 和 settings。
- 后果：建立 machine-readable upstream baseline 和 installed parity suite；任一 missing/hidden/degraded core capability 都阻止候选。

### D-032 — Center 承载分层插件生态

- 状态：ACCEPTED
- 决定：Center区分official-core、Penglai built-in、Penglai first-party和future community-reviewed。0.5内置Center/IM/ASR/MOSS-TTS/Context/Memory/Budget/Companion；社区插件须经来源、许可证、签名/完整性、权限、兼容、隔离、迁移、回滚与安全审核。
- 后果：本版建立 provenance schema/badge/policy 扩展点，但不联网、不接受任意 npm/Git/URL、不显示尚未实现或未审核的假卡。

### D-033 — 当前候选是 Penglai 0.5.0 三平台公开准备版

- 状态：ACCEPTED
- 决定：版本统一为0.5.0，candidateKind=`public-publication-candidate`；用户安装包固定为macOS arm64 DMG、macOS x64 DMG、Windows x64 Setup。
- 后果：旧alpha版本和单DMG计划全部失效；少一target、改名复用或跨arch closure均不能Ready。

### D-034 — 0.5.0 采用 community-verified trust tier

- 状态：ACCEPTED
- 决定：沿用用户认可的0.4.1公开信任边界：macOS ad-hoc/not notarized，Windows无Authenticode；installer/updater/checksums使用独立minisign/Ed25519完整性签名。
- 后果：文档/UI必须诚实提示系统信誉警告，不指导关闭安全机制；未来OS-trusted需另build/重验。

### D-035 — 0.4.1 到 0.5.0 是 clean-generation install

- 状态：ACCEPTED
- 决定：不做自动updater bridge，不迁移会话、credential、config或DB，不删除旧data；0.5使用隔离generation root。
- 后果：只读legacy detector显示fresh安装说明；Workspace与旧data永不进入0.5 delete plan。

### D-036 — 0.5 使用 signed assisted upgrade

- 状态：ACCEPTED
- 决定：从0.5开始检查canonical signed manifest、下载并验签当前平台installer、用户确认后打开原生DMG/Setup，使用update journal完成迁移与恢复。
- 后果：没有Developer ID时不宣称macOS silent auto-update；未来autoUpdater需OS-trusted ADR与真机升级验收。

### D-037 — 升级与卸载属于0.5发布硬能力

- 状态：ACCEPTED
- 决定：Windows提供current-user NSIS与uninstaller；macOS提供设置内数据/卸载向导。默认卸载保留data，complete delete按类别和二次确认。
- 后果：root/home/Workspace/legacy/symlink/junction/reparse、locked failure必须fail closed；不能为方便强删。

### D-038 — 本地native runner取代GitHub Actions依赖

- 状态：ACCEPTED
- 决定：Apple Silicon本机、Intel Mac/等价native runner、Windows x64本机/VM使用统一release contract与evidence bundle。
- 后果：Rosetta/ARM模拟只能预验；缺native时先完成其余工作，最后精确AWAITING，不能伪绿。

### D-039 — deterministic public-export是未来开源同步边界

- 状态：ACCEPTED
- 决定：private source通过allowlist生成可重复public tree与tree hash；三平台artifact绑定private source和public export。
- 后果：未来public commit SHA可不同，但产品树必须等价；验收后不得从不同源码重建资产偷换。

### D-040 — Codex验收先于任何公开操作

- 状态：ACCEPTED
- 决定：本轮只冻结private candidate和publication manifest，开源repo/tag/Release/channel保持未执行。
- 后果：即使Codex PASS，也需用户新的明确授权才开始公开任务。

### D-041 — 0.5 私聊支持 text+voice

- 状态：ACCEPTED
- 决定：微信/飞书授权私聊同时支持文本和语音；入站语音调用`@penglai/asr`，exact durable final可按binding调用`@penglai/moss-tts`。
- 后果：微信硬保证可见可播放audio附件+文本回落，native气泡只凭live capability；飞书使用official native audio。群/图片/普通文件/视频/卡片仍拒绝。

### D-042 — 0.5 恢复Penglai已验证的原生优势

- 状态：SUPERSEDED_BY_D-057
- 决定：早期候选曾将`@penglai/context`与`@penglai/memory`作为两个插件；0.5.5不再采用该包装。
- 后果：保留为历史决策记录，不能用来恢复独立Context产品卡或loader项。

### D-043 — DSH已有能力只复用

- 状态：ACCEPTED
- 决定：Goal/Todo/Skills/MCP/Web/Attachments/Schedule/TokenMeter继续由pinned official DSH拥有；Penglai只做parity、帮助/IM命令composition和差异化插件消费。
- 后果：禁止恢复0.4.1 EpisodeRunner、Task/Run control plane、Skill/MCP/model registry或第二计量/调度核心。

### D-044 — 蓬莱记忆采用显式scope/consent

- 状态：ACCEPTED
- 决定：蓬莱记忆的资料源层只索引用户显式授权realpath并只删派生数据；记忆层分global L1/Workspace/candidates，global/SOP长期写入需visible diff和Owner确认，SOP复用official Skills。
- 后果：来源状态由host验证；模型不能修改源文件、跨Workspace污染或无确认写global/SOP。

### D-045 — Companion默认关闭且无无人值守工具

- 状态：ACCEPTED
- 决定：Companion复用official Schedule与dedicated DSH Turn，fresh关闭；启用需exact binding、quiet-hours、rate、budget与text/voice consent，权限封顶plan/no-unattended-tools。
- 后果：不得伪造用户消息、执行shell/审批、读新目录、群发或扩大allowlist；disable/logout后资源与外发为零。

### D-046 — IM音频转换使用随包固定WASM闭包

- 状态：ACCEPTED
- 决定：微信入站使用`silk-wasm@3.7.1`；飞书双向使用`libopus-wasm@0.3.0`与Penglai受限Ogg容器实现。两者作为`@penglai/im`运行依赖随包携带、锁定integrity/license/runtime hash。
- 后果：安装包不依赖ffmpeg、Homebrew、PATH、Python、PowerShell、postinstall或首次联网；codec magic/checksum/时长/采样率/声道/大小与取消均fail closed。

### D-047 — 前置 pre-DSH 向导取代 DSH Web 内引导遮罩

- 状态：ACCEPTED
- 决定：首次引导不再在 DSH Web 内渲染全屏遮罩或注册`settings.onboarding`。未完成引导时主窗口加载经认证代理同源提供的 `/wizard` plain HTML/JS/CSS 前置页；ledger `current === "COMPLETE"` 后切入 official DSH Web。见 ADR 0030。
- 后果：onboarding 不再依赖 DSH Web 先启动；`wizardFinished` 在 official 面加载成功后才下线 `/wizard`，失败则回滚；ledger 是唯一事实源，按非 symlink app-private 文件校验。DSH 的 theme/locale/Models/Workspace/Session/tools/approvals/settings 不变。

### D-048 — IM 渠道默认官方一键扫码

- 状态：ACCEPTED
- 决定：微信、飞书和以后的渠道默认官方一键扫码。微信把 iLink `qrcode_img_content` 画成 PNG。飞书走 `accounts.feishu.cn/oauth/v1/app/registration` 创建 PersonalAgent，再把凭据写入 official credentials 并长连接。
- 后果：禁止假二维码和用户 OAuth Device Flow。手动 App ID/Secret 只作后备。

### D-049 — 发行层拥有用户可见身份，不另造聊天 UI

- 状态：ACCEPTED
- 决定：向导、欢迎页和模型自称均为蓬莱/Penglai。模型身份走 official `system-prompt/assemble` 改写 `harness:identity`。About 保留 DeepSeek Harness 归属。不替换 official DSH 对话 chrome。
- 后果：用户问「你是谁」时不得再自称 DSH；不得借此做第二套 Agent/Session/聊天 UI。

### D-050 — IM 扫码后直接对话

- 状态：ACCEPTED
- 决定：对齐最新 Hermes Agent 与 PenglaiAgent 0.3：一键扫码后，扫码者/创建者私聊自动绑定 official 默认 Workspace/Session，直接发「你好」即可。微信确认后必须立刻 startReceive。飞书长连接后第一条私聊同样自动绑定。微信与飞书共享同一 official 默认 Session（0.3 `owner:default`）。
- 后果：`/绑定 <token>` 与绑定页不再是首次路径；它们只用于换官方会话或额外对端。不得按焦点或最近活动猜测 Session。无 official 工作区时仍 fail closed。覆盖旧“已连接不等于已绑定 / 必须先选 Workspace”作为默认个人路径。

### D-051 — 0.5.0 在冻结前升级到 official DSH rc.8

- 状态：ACCEPTED
- 决定：产品 pin 从 `@deepseek-ai/dsh@0.1.0-rc.7` 升到 GitHub official prerelease `dsh-v0.1.0-rc.8`（commit `141eb6fef83422698aef7a981029e843e8161534`，npm integrity `sha512-VQU5NlomrKLRgcXuOf+sxWFvqxPA8q9vMhrKPlPPXiOJEhGlGlAdiyxZvZxkCVI+v0zbhe21cY3/luLyxpSzzA==`）。npm `latest` 仍指向 rc.7、`next` 指向 rc.8，因此这不是无条件跟随 dist-tag，而是冻结前按 exact tag、hash、API 与 closure 复验后的显式选择。
- 后果：rc.8 新增的 `sidebar.brand.mark`、`sidebar.brand.name`、`conversation.hero.brand.mark` official single slots 承载 Penglai logo/wordmark，overlay 从四个 DSH 文件缩为 title、首次披露、hero copy/background 三个 UI-only 文件；不再 patch sidebar 或替换 hero icon 实现。rc.8 SQLite 格式与旧版不兼容，0.5 继续执行 clean-generation，不读取、迁移或删除 rc.7/0.4.1 数据。DSH Web 图片能力可透传，IM 的 text+voice-only 拒绝门不放宽。

### D-052 — fresh 是纯 DSH core，可选蓬莱扩展按需安装

- 状态：ACCEPTED
- 决定：安装包离线携带所有已审核第一方 tarball，但 fresh profile 只安装并加载承载品牌、引导续接和目录事务的 `@penglai/plugin-center`。IM、ASR、MOSS-TTS、Context、Memory、Budget、Companion 与 reference 默认不写入 profile `node_modules`、不进入 loader；用户点击“安装并启用”后才验 hash/manifest/DSH/target、事务式安装并读取 actual inventory。
- 后果：DSH 在没有任何可选蓬莱能力时必须独立可用；可选插件页面只随各自 client fiber 出现。Center 是发行管理组件而非可卸载扩展。disable 保留已安装包供以后重启用；uninstall 仍须走资源归零和事务回滚。品牌 single slots 使用 `priority=-100` shadow official priority 0，避免重复注册且保留 official fallback。

### D-053 — Penglai 设置使用嵌套子菜单，语音策略同时提供可视化与命令入口

- 状态：ACCEPTED
- 决定：Center 是“蓬莱”一级设置项；已启用的第一方插件使用保留的 `penglai-*` section id 命名空间。rc.8 official `settings.section` 没有父子字段且 SlotCore 会丢弃未知 option，因此 exact-version/hash 的 settings renderer UI-only overlay 按 id 命名空间把这些 section 渲染为嵌套子菜单，不建内容区第三列。每个 IM binding 在设置页直接管理接收语音、回复模式与 MOSS voice，同时保留 `/语音`、`/声音` 快捷命令；两套入口写同一持久策略。
- 后果：插件未安装/未启用时不出现子项；ASR/TTS 模型下载显示真实进度/速度并复用 operation id。微信 native bubble 只有“发送 live probe → 用户确认可见”后才能启用，失败或未确认继续使用可播放音频附件与 text fallback。

### D-054 — 0.5.0 首发收敛为 Apple Silicon 单一安装包

- 状态：ACCEPTED（Owner 2026-08-20 明确授权）；0.5.1 范围由 D-055 扩展，0.5.0 已发布边界不变
- 决定：0.5.0 公开 release set 只包含 `Penglai_0.5.0_macos_aarch64.dmg`。Intel macOS 与 Windows 的构建、NSIS、ACL、Job Object 等工程资产保留为后续路线，但不属于 0.5.0 支持矩阵、Hard registry 或 Release 资产。Owner 同时授权把脱敏 public-export 替换开源 `PenglaiAgent` 的 `main` 工作树、更新官网并创建 `v0.5.0` Release。
- 后果：发布文案必须明确 Apple Silicon/macOS 13+、ad-hoc/not notarized、0.4.1 clean-generation 边界；不得声称 Intel/Windows 已发布。公开 main 通过普通提交替换旧 Pi/Tauri 产品树，不重写 Git 历史；Release 必须使用私有 main 构建并验收的 exact DMG bytes。

### D-055 — 0.5.1 冻结 DSH 0.1.1-rc.1 并声明三端

- 状态：ACCEPTED（本地工程，尚未授权 push/tag/Release）
- 决定：0.5.1 以 `@deepseek-ai/dsh@0.1.1-rc.1`（tag `dsh-v0.1.1-rc.1`，commit `528c682e061696f5a160f363f236ecbf53cbd006`，npm integrity `sha512-HVauMT0F7MWUctkxzBcu5PMFc8j0lm0kX+4IbcUsA7Oh+/xv7xhigEDP0SaSOM/kR48U/BldHbZru116DcZz0w==`）为唯一核心。release target 为 `darwin-aarch64`、`darwin-x86_64`、`win32-x86_64`。0.5.0→0.5.1 仅手动覆盖；PPDP 与后续同平台 PUDP 属于 0.5.1。
- 后果：不得跟随 npm `latest`/`next`；Intel/Windows 缺原生 runner 时该 target 为 BLOCKED；不得把 ARM Electron 改名成 x64。

### D-056 — 0.5.2 修复 rc.1 首次引导并实测 0.5.1 辅助升级

- 状态：ACCEPTED（Owner 2026-08-22 明确授权修复、三端构建、发布和升级验收）
- 决定：0.5.2 继续固定 DSH `0.1.1-rc.1`，修正完成门禁对 rc.1 `storages/workspace.json`、`global.workspaceIds`、`sessions/**/session.jsonl.zstd` 与嵌套 `credentials.refs` 的读取；“上一步”必须回滚持久引导状态和依赖事实。发布前必须用临时 BYOK 在 Apple Silicon 安装包完成真实模型测试与第一条 Turn，并用公开版 0.5.1 的 PUDP 路径发现、下载和安装公开版 0.5.2。
- 后果：临时 secret 不得进入源码、命令输出、evidence 或 GitHub；Intel Mac 与 Windows x64 仍必须由对应原生 runner 构建并运行安装/插件兼容门禁。0.5.2 Release 继续使用现有离线 Ed25519 信任根、不可变 tag 资产和用户确认的系统安装器，不引入 silent update。

### D-057 — 0.5.5 只有一个蓬莱记忆插件

- 状态：ACCEPTED（Owner 2026-08-23 要求个人上下文与分层记忆真正融合）
- 决定：`@penglai/memory`是fresh profile、catalog、loader inventory与用户界面中唯一的记忆插件。授权资料、FTS5索引、来源卡、分层记忆、图谱、纠错/遗忘与official Skill沉淀编译进同一host/client包。旧`@penglai/context`只作为0.5.3升级输入被移除，其派生索引保留并由Memory接管。
- 后果：隐藏旧卡片或改标题不算融合；fresh/upgrade/installed证据必须反证独立Context package、profile项和inventory行。

### D-058 — 0.5.6 自动 Workspace 记忆、统一 Owner Broker 与 Artifact Service

- 状态：ACCEPTED（Owner 2026-08-24 要求真实使用反馈必须落实到生产动作，而不是只修设置页）
- 决定：fresh Memory 默认“智能整理 Workspace”。curator 必须是同一 official DSH 环境中的 no-tools Agent，Host 负责封闭格式、secret/敏感/注入风险校验；只允许自动保存 exact Workspace 的安全项目事实，personal/global/SOP 仍需 Owner。Office、Memory、IM、Plugin Center 和持久 Artifact 统一消费 Main Owner Broker，receipt 绑定 action/object/scope/digest/destination/revision，真实动作成功后才 complete。Office/IM 文档与音频使用 `artifact:<uuid>`。official DSH `0.1.3-alpha.2` 已有 generic file Turn（`uploadFile` receipt + `PromptContentPart` `type: 'file'`）；仍禁止 DOM overlay、第二会话引擎、图片伪装或隐形 prompt。Penglai `bindComposerTurn` 尚未接到这条官方 receipt 路径，产品不得提前宣称会话输入框支持 DOCX/XLSX/PPTX/PDF。
- 后果：记忆无需用户说“记住”才能产生当前项目记忆，但不能跨 Workspace 或自动变成个人记忆。renderer boolean/UUID 不是授权。相同字节跨 Workspace 仍是不同 binding。会话输入框当前诚实声明 official text/image，外加“官方 file receipt 已存在、Penglai 未接线”。微信/飞书私聊图片走 official image store、文件走 Artifact Service，群聊/视频仍拒绝。

### D-059 — 0.5.6 IM 可用性与公开发布授权

- 状态：SUPERSEDED by D-060 for 0.5.7 channel availability; the 0.5.6 publication authorization remains historical fact
- 决定：0.5.6 只有微信、飞书进入 `LIVE_CHANNEL_IDS`。钉钉、企业微信、QQ、Slack、Telegram、Discord、WhatsApp 只显示不可用/路线图，不能 Connect、bind、send，也不能伪造 QR；WhatsApp 标注社区协议和账号风险。发布必须按 `docs/0.5.6/RELEASE_RUNBOOK.md` 从一个 clean SHA 取得三端原生安装证据和不可变十资产公网回读。
- 后果：授权不覆盖失败门禁，也不允许上传临时 API key、账号身份、二维码、聊天正文、私有路径、profile、日志、私有媒体或签名私钥。源码、打包、native、installed、live、public 证据分别报告。

### D-060 — 0.5.7 九渠道连接入口、单一 IM Core、官网进 main

- 状态：SUPERSEDED by D-061；本条保留 2026-08-25 候选阶段的历史决策
- 决定：用户只看到一个「消息连接」插件 `@penglai/im`。九个平台都有真实连接入口，不再把后七个显示为路线图。manifest 的 `live` 是历史兼容字段，只表示 0.5.7 包含真实 adapter 实现，不表示用户已启用或 live-account 已验收。没有 live evidence 不得在 README、官网或 Release 中声称九平台全部支持。DSH 继续固定 `0.1.1-rc.2`。DSH-IM 只参考 unsigned `v3.0.5` / `64587b3b6162fa34f1c3ddb335a254d4154c9175`（更早版本为历史 pin），禁止安装整包、复制 `lib/`/`bin/`/`cordis.patch.yml`。v3.0.3 的 WhatsApp 群聊改动与蓬莱 private-only 规则冲突且已由上游回滚；0.5.7 只新增 exact `ilinkai.wechat.com` 和卡片状态布局原则。Slack/Telegram/Discord 禁止伪装扫码。WhatsApp 默认关闭，`supportLevel: experimental`，`risk: community-protocol`。官网源文件进入 `main` 的 `website/`，`gh-pages` 只保存审核后的部署产物。提交身份文件保持 `phase=UNFROZEN` 且 `sourceSha=NONE`，这是模板状态；候选 evidence 由构建绑定真实 Git SHA，源文件不得伪造无法自引用的 commit。
- 后果：渠道适配器只做认证、收发、状态和媒体转换。所有高影响操作继续走 Main Owner Broker。Grok Build 终点是远端 `0.5.7` 分支和指向 `main` 的 Draft PR；不合并、不打 `v0.5.7`、不发 Release、不部署生产官网。

### D-061 — 0.5.7 最终八渠道发行边界与发布后验收分层

- 状态：ACCEPTED（Owner 2026-08-27 最终发行决策）
- 决定：0.5.7 只分发微信、飞书、钉钉、企业微信、QQ、Slack、Telegram、Discord 八个平台连接入口；`@penglai/im` 仍是唯一 IM runtime。WhatsApp 社区 runtime、Baileys 及 GPL-3.0 libsignal 不进入生产依赖、插件包或安装包，兼容性说明卡没有连接动作。已公开 `v0.5.7` tag、十个附件、源码 SHA 与签名/摘要保持不可变。自动化发布门禁与需要所有者账号或长时间运行的补充验收分开记录；补充验收缺失不得伪造 PASS，也不反向改写已经完成的自动化和公开字节证据。
- 后果：当前 README、官网、Release 与现行安全/架构文档统一使用八渠道发行口径。真实账号验收可在发布后由 Owner 独立补做。官网继续保留现有水墨视觉、中文根页与 `/en/` 英文页，不以发布后文档修正重做视觉站点。

### D-062 — 永久移除 WhatsApp 平台

- 状态：ACCEPTED（Owner 2026-08-28 明确决定）
- 决定：从 0.5.8 起，Penglai 不再支持、接入、展示、实验或规划 WhatsApp。现行产品面的兼容性卡、manifest/channel identity 暴露、guided/device-link/QR 路径、adapter/runtime 源码接线、Baileys/libsignal 依赖以及打包、测试和文档入口均须移除；不得以 community、experimental、disabled 或 future roadmap 形式重新引入。已经公开的 0.5.7 tag、Release、附件与历史文档保持不可变，历史事实和来源审计继续由 Git 历史保存。
- 后果：0.5.8 迁移必须证明现行产品、runtime、catalog、安装包、依赖闭包、lockfile、SBOM、许可证和公开能力矩阵中均不存在 WhatsApp。历史发行审计可以保留在明确的历史语境中，但不能继续作为现行产品入口或活跃实现。未来若要重新引入，必须由 Owner 作出新的明确决定并取代本决策。

### D-063 — 0.5.8 固定 DSH 源码基线与预览分支开发边界

- 状态：PARTIALLY SUPERSEDED by D-064（固定源码身份继续有效；npm 前置与发布授权边界已被取代）
- 决定：0.5.8 的上游源码基线固定为官方轻量 tag `dsh-v0.1.2-alpha.1` 对应的精确 commit `cd5ef8148158c3a752a658978873241fdf8e2bbc`，不再等待或选择所谓“最新”源码。Owner 授权在 `0.5.8-preview` 持续实现、验证、分批提交和推送，不建立 npm 发布监控。当前允许隔离构建固定上游源码、完成迁移矩阵、仓库盘点、特征测试，以及不依赖新 npm 闭包的蓬莱自有修复。
- 后果：源码可构建不等于 npm package、Penglai closure、native、installed、live 或 public 证据。在与固定源码匹配的官方 npm 包集发布前，Penglai 的产品 manifest、lockfile 与发布合同继续保持 0.5.7 的 DSH `0.1.1-rc.2`，不得使用源码路径、Git URL、私有 tarball 或兼容 ApiProxy 伪造 0.1.2 产品集成。官方包出现后须人工核对 exact version、integrity、生成 Remote/client 产物、依赖与许可闭包；预览工作不得进入 `main`、改写 `v0.5.7` tag/附件、发布 package/Release 或部署公开页面，除非 Owner 另行明确授权。

### D-064 — 0.5.8 使用固定官方源码闭包并完成全链路发布

- 状态：ACCEPTED（Owner 2026-08-30 明确取代 D-063 的 npm 前置与发布授权边界）
- 决定：0.5.8 不等待官方 npm。Penglai 对 D-063 固定的官方 `dsh-v0.1.2-alpha.1` / `cd5ef8148158c3a752a658978873241fdf8e2bbc` 使用上游冻结 lockfile、完整 build、官方 `release:pack` 和 `release:verify-packed-install` 建立未经修改、保留官方包名但不公开发布到 `@deepseek-ai` scope 的本地 tarball 闭包。只有 commit、tree、archive、工具链、完整包数、每包摘要、许可、生成产物和外部 clean install 都通过后，Penglai 才把 manifest、lockfile、runtime、profile 与 release identity 原子迁移到 alpha.1。未来官方 npm 只做人工差异核对，不阻塞开发或发布。
- 后果：Owner 授权在 `0.5.8-preview` 持续开发、提交和推送，完成后创建 PR、通过必需 CI、合并 `main`，从同一最终 main SHA 构建 Apple Silicon、Intel Mac 与 Windows x64 客户端，组装并发布精确 0.5.8 资产且执行公网字节回读。0.5.7 tag、附件和历史叙事不得改写。根 README、双语 `website/`、Release Notes 与仓库元数据只能在 0.5.8 Release readback PASS 后写入观测到的真实 SHA、大小、摘要和下载链接，再部署并回读 `gh-pages`。

### D-065 — 0.5.9 整体迁移到 DSH alpha.2 官方 npm cohort

- 状态：ACCEPTED（Owner 2026-08-31 明确决定；D-063/D-064 继续作为 0.5.8 不可变历史）
- 决定：Penglai 0.5.9 使用官方 npm `alpha` dist-tag 的精确 DSH `0.1.2-alpha.2`，对应 tag `dsh-v0.1.2-alpha.2` 与 commit `0a53fb55bea101816fa226bb964ae2bed71c343b`。发行输入必须是固定并带 registry integrity 的完整 257 包 DSH/vendor/Landlock cohort，不得混装 alpha.1，不得用源码路径、Git 依赖或本地重打包替代。依赖图、lockfile、runtime closure、profile、release identity、全部第一方插件与插件中心必须原子迁移；RemoteError、会话 projection、独立 DSH Home generation、连接生命周期、插件 inventory/事务/回滚及用户可见错误脱敏都须重新取证。alpha.2 是完整可消费的官方预发布版，不得宣称为 stable。
- 后果：Owner 授权删除旧预览分支后在 `0.5.9-preview` 分批开发与推送；全部适用的源代码、合同、集成、安全、供应链、clean closure、installed/live/soak 与三端原生门禁通过后，创建 PR、合并 `main`，从同一干净 main SHA 构建并发布 v0.5.9。0.5.8 tag、附件、README/官网公开事实保持不可变；0.5.9 的 README、双语官网、Release Notes、摘要、大小与下载链接只能在不可变 GitHub Release 公网字节回读通过后写入并部署。

### D-066 — 0.5.10 固定 rc.1 官方包、正常测试与完整发布

- 日期：2026-09-03。
- 决定：固定官方 DSH `0.1.2-rc.1`，tag `dsh-v0.1.2-rc.1`，commit `a66e4702047846cdaa10c66c9d3df3951f5ea70d`。完整 254 包 npm cohort、原始 tarball、registry 签名、固定源码 manifest 与可选间接依赖原子核对。
- 适配：Session 快照用于消息恢复、预算和陪伴；0.5.8 / 0.5.9 的 Home 保留并复制到独立 rc.1 代际，健康检查后切换，回滚恢复旧指针。
- 发布：Owner 已授权正常测试、推送、PR 合并、同一干净 main SHA 的三端原生构建与安装验证、十项完整签名附件、不可变公开回读、README 和双语官网收尾。两小时测试不执行，也不是待补证据。真实账号通信仅按实际执行结果声明。
- 文档：开发期不能拿历史 0.5.8 文档断言充当当前发布 PASS；发布后的当前 README、SECURITY、站点与发布清单必须独立校验。本地操作 SOP 不公开。历史版本决议继续作为历史记录保留。

### D-067 — 0.5.11 冻结 rc.1 cohort，并授权改写产品身份后发布

- 日期：2026-09-07。
- 决定：0.5.11 冻结官方 DSH `0.1.2-rc.1` / `dsh-v0.1.2-rc.1` /
  `a66e4702047846cdaa10c66c9d3df3951f5ea70d` 完整 254 包 npm cohort。拒绝用不完整的
  `dsh-v0.1.3-alpha.1` 标签混装。Node `22.22.2`、Electron `43.4.0`、pnpm `11.7.0`
  随该 cohort 保留。Owner 已授权把产品身份、`package.json` 与 `release-contract.json`
  改为 **0.5.11**，并完成三端原生构建与十项附件发布。已发布的 **v0.5.10** tag 与附件
  保持不可变。
- 迁移/回滚：升级保留旧 DSH Home，健康检查后再切指针；插件中心恢复 last-good
  profile；Windows 先写入 `$INSTDIR.pending`，失败则恢复 `$INSTDIR.previous`。
- 后果：机器可读冻结记录为 `docs/0.5.11/COHORT_FREEZE.json`，必须与
  `packages/release-identity/src/pins.ts` 和 `release-contract.json` 一致。0.5.10
  的 tag、附件和公开下载不得改写。README/官网 0.5.11 下载声明只能在公网字节回读后更新。

### D-068 — 0.5.12 全流程授权：优先完整 alpha.2 cohort，并修复 0.5.11 核查缺陷

- 日期：2026-09-08。
- 决定：Owner 授权 **Penglai 0.5.12** 完整开发、上游升级适配、缺陷修复、正常
  测试、推送与 PR 合并、三端原生构建、精确十项附件不可变发布及 README/
  既有 gh-pages/pages.dev 官网更新与公开回读。Codex 只做产品经理统筹。
- 上游：优先消费官方 DSH `0.1.3-alpha.2` **完整后继** npm cohort（包数以实际
  依赖图与 registry integrity 为准，不得假定 254，不得混代、源码路径、Git
  依赖或本地重打包）。若可证明阻断，必须写明处置，不能只重复 0.5.11 的
  “npm 没有包”。Node 22.23.2、Electron 43.6.0/44.2.0、Mnemon 0.2.8、飞书
  1.73.3、sherpa-onnx 1.13.7、onnxruntime-node 1.29.0 及其他生产依赖按
  兼容性/安全收益评估后升级或保留，并留下证据。
- 必须修复并取证：Windows 卸载效果在测试清理前证明；不得关闭 Defender
  或加排除来通过原生升级；NSIS 升级/回滚有完整校验且禁止混合代际安装树；
  进程停止绑定目标安装/数据根；三端可用且用户可见的摘要绑定 PDF 页预览；
  0.5.11 开发树文档以历史快照+终裁整理，0.5.12 账本自洽。
- 已发布 **v0.5.10** 与 **v0.5.11** tag/附件不可变。两小时 installed soak
  排除；`test:soak` 保留。真实账号缺凭据记 `LIVE_NOT_RUN`，不升为新发布阻断。
- 后果：执行账本为 `docs/0.5.12/`。Owner `AGENTS.md` 与
  `docs/0.5.7/RELEASE_RUNBOOK.md` 暂存修改不进入本任务提交。

### D-069 — 0.5.12 省略新增 PDF 页预览与捆绑 Poppler

- 日期：2026-09-08。
- 决定：Owner：「Pdf为什么卡那么久？没有必要的一个东西，不能跳过吗」。
  Codex PM 接受：本版省略新增 PDF 页预览，撤回其新依赖与对应验收，保留
  既有 PDF/Office 能力，继续其余 0.5.12 发布。记录为
  **DEFERRED_BY_OWNER / OUT_OF_SCOPE**，不是 PASS。
- 范围：撤回捆绑 Poppler `pdftoppm` 供应链、打包、工作流、测试与 SBOM/
  NOTICE 声明。不引入替代渲染器。保留 0.5.11 已有的 PDF 检查、摘要绑定
  文本预览，以及主机 PATH 上可选 `pdftoppm`（非三端打包证据）。
- 后果：I05 打包页光栅不再是 0.5.12 发布阻断。不得把该延期项标成 PASS。
  0.6.0 未经新的明确 Owner 请求不得重新纳入。

### D-070 — 0.6.0 四端全流程授权：DSH 0.1.5-alpha.1、DSH IM 4.17.1、龙芯 UOS

- 日期：2026-09-09。
- 决定：Owner 授权 **Penglai 0.6.0** 完整开发、官方 DSH 与 DSH IM 及其他
  适用插件/依赖升级适配、已发现缺陷修复、正常测试、推送与 PR 合并、
  四端原生构建、更新后的精确附件不可变发布及 README/既有 gh-pages/
  pages.dev 官网更新与公开回读。Codex 只做产品经理与 GUI 验收操作。
  Grok 4.6 xhigh 负责实现与技术审查。该授权仅覆盖 0.6.0，不改写已发布
  0.5.10/0.5.11/0.5.12。
- 上游：消费官方 DSH `0.1.5-alpha.1` **完整** npm cohort（tag
  `dsh-v0.1.5-alpha.1` / commit `5dda764ed3aa172535a7967b06ff95d9cbfe536a`；
  包数以实际依赖图与 registry integrity 为准，不得假定 254/263，不得混代、
  源码路径、Git 依赖或本地重打包）。会话 V3 必须保留原日志，禁止静默丢弃
  与降级读取。DSH IM `@xmanrui/dsh-im@4.17.1` 审查后忠实接入 `@penglai/im`，
  不得安装其 runtime、复制 `cordis.patch.yml`、引入 WhatsApp 或替换办公插件。
- 第四目标：统信桌面操作系统 **20** 专业版 **1070**（64-bit），内核
  `4.19.0-loongson-3-desktop`，CPU Loongson-3A6000-HV @ 2.5 GHz，target
  key `linux-loong64`，`.deb` Architecture `loongarch64`。Owner 未要求升级
  该系统。UOS V20 + 4.19 按公开资料为旧世界 ABI；3A6000 不能单独证明
  新世界用户态。`dpkg`/glibc/loader 仍未在机上测量。new-world Electron 43
  与 unofficial-builds Node 22.23.2 已证明不兼容该 ABI。允许已审查、带许可
  证与摘要的**旧世界** Electron/Node/原生组件（例如 Loongson ftp Electron
  22.3.27 作为已演示路径），并诚实写出与三端官方 43.6.0 的 Chromium
  安全代际差。不得静默改用 V25、不得 `--no-sandbox`、不得伪造 Landlock
  （Landlock 需内核 ≥5.13）。不得用交叉编译、QEMU 或 linux-x64 冒充龙芯
  native。可行性备忘不是完成。
- 已发布 **v0.5.10**、**v0.5.11** 与 **v0.5.12** tag/附件不可变。两小时
  installed soak 排除；`test:soak` 保留。真实账号缺凭据记 `LIVE_NOT_RUN`。
  PDF 页预览/Poppler 仍为 D-069 延期。
- 后果：执行账本为 `docs/0.6.0/`。公开下载在 v0.6.0 回读前仍指向 0.5.12。
  该授权已完成公开发布；v0.6.0 附件不可变。

### D-071 — 0.6.1 全流程授权，分阶段执行：DSH 0.1.5-rc.1、四端不变、审计缺陷修复

- 日期：2026-09-10。
- 决定：Owner 授权 **Penglai 0.6.1** 完整发布流程：升级官方 DSH `0.1.5-rc.1`
  完整 npm cohort，修复 0.6.0 审计缺陷，适配全部第一方/伴随插件，改进安装器，
  更新 README 与两个既有网站，并在适用门禁后进行 PR/`main` 合并、四端原生构建、
  不可变发布与公开回读。分阶段源码-only 限制只是排序，不是再次索权。当前
  worker 阶段交付源码、当前原生生命周期合同与后续代表包，不创建 PR、不合并
  `main`、不打 tag、不上传、不部署公开下载。Codex 管理与 GUI 验收；Grok 4.6
  xhigh 负责实现与技术审查。已发布 0.5.10/0.5.11/0.5.12/0.6.0 不可变。
- 上游：消费官方 DSH `0.1.5-rc.1`（tag `dsh-v0.1.5-rc.1` / commit
  `183f08e9c6dde7e36cd2318eaee70b0da08fb35e`）。包数以实际图为准。不得混代、
  源码路径、Git 依赖或本地重打包。不得静默跟随 npm `latest`。
- 四目标不变，含 UOS 20 old-world。0.6.1 UOS 真机安装/启动/功能为
  `OWNER_POST_RELEASE`：Owner 在发布后手动测试安装包。0.6.0 的 UOS
  `OWNER_POST_RELEASE` 不是 0.6.1 native PASS，也不是未来blanket例外。
  四包与架构/ABI/闭包/完整性仍要求。
- 两小时 installed soak 排除；旧版本已安装升级验收与上一版安装包下载为
  `OWNER_EXCLUDED`；当前 Mac/Windows 原生生命周期是全新安装、重启续跑与默认
  卸载（`verify:fresh-install-uninstall`）。不得把未跑的升级标成 PASS。
  `test:soak` 保留。无凭据 wizard-to-API 边界证据不需要私人账号；真实供应商
  账号验收仍为补充项。
- 后果：执行账本为 `docs/0.6.1/`。公开下载在 v0.6.1 回读前仍指向 v0.6.0。

### D-072 — 0.6.1 IM：官方 FileBlock 入站、在线别名、RemoteError/preset、可选 Darwin iMessage

- 日期：2026-09-10。
- 决定：在现有 `@penglai/im` 内完成当前 dsh-im 追踪。不安装 `@xmanrui/dsh-im`
  runtime。四件套目标不禁止 Darwin-only 可选能力。
- 钉扎：rewrite-source 4.17.1 `464c0a91762ebd0befc2d179f036eaae4864fb0e`；
  已发布 4.18.1 `d01bd3450c6d17db2b3386ec44ffa474fd15b03e`；未发布别名
  `606ced1b5e4f02fe4a1afc9462014f3db1176396`（不是 npm 4.18.1 字节）。
  官方 DSH 仍为 `0.1.5-rc.1` / `183f08e9c6dde7e36cd2318eaee70b0da08fb35e`。
  不得跟随 dsh-im 的 `0.1.5-alpha.1` 兼容声明，也不得把 alpha.2 写成比 rc.1
  更新。
- 入站非图片：微信/飞书已下载字节走官方 `attachments.saveFile` /
  `FileAttachmentRef` / `FileBlock`，精确 Workspace/Session/account/route。
  PNG/JPEG/WebP/GIF 仍走 `saveImage`。语音仍走 ASR。已批准 Office handle
  仍走 action-bound artifact。无 receipt 不得假装文件回合成功。官方 Web
  任意扩展上传已经可用，不得关掉或改写成通用预览器。
- 在线别名：本地显示名，trim、≤80、禁控制字符；空别名恢复原名；不重连、
  不动凭据/account/peer/route/session。
- RemoteError/preset：透传 `isDSHRemoteError` 与 `failure.code`；
  `agent-preset[-/]*` 为 `PRESET_UNAVAILABLE`，文案用蓬莱 `/项目` `/新建`。
  missing-session 分类不在本里程碑实现。
- 可选 iMessage：见 ADR 0046。私聊文本、默认关、显式 `macos-messages`。
  native/live `LIVE_NOT_RUN`。
- 明确不适用：第二管理 HTTP、默认 LAN trust、Office 渠道、WhatsApp、
  wecom-app 回调、DOM 注入、Telegram Rich Draft 直播思考、默认启用 Teams
  或改默认供应商。
- 后果：执行账本 `docs/0.6.1/DSH_IM_DELTA.md`。不改写 0.5.x/0.6.0 历史。

### D-073 — 0.6.1 三目标发布：Owner 排除 Intel Mac

- 日期：2026-09-11。
- 决定：Owner 指令「不管 intel芯片的，赶紧发布」取代 D-071 中 0.6.1 必须四端
  发布的要求。0.6.1 精确目标为 `darwin-aarch64`、`win32-x86_64`、
  `linux-loong64`。精确附件十项：三安装包加七项元数据。`darwin-x86_64` 不进入
  0.6.1 native matrix、必需要证或 updater coverage。不得把
  native34542847487 Intel 失败标 PASS，不得为 Intel 开 ad hoc 发布旁路。
  缺任一所选目标仍失败；把 Intel 加入本版精确集合仍失败。
- 历史：已发布 v0.6.0 四端十一附件与更早版本合同、归档文档/测试保持不可变。
  Intel 通用打包/校验工具保留，供历史校验使用，不构成本版精确集合。
- 后果：当前契约见 `release-contract.json` 与 `docs/0.6.1/`。公开下载在
  v0.6.1 回读前仍指向 v0.6.0。后续 PR/`main`/三端原生/不可变发布仍由
  manager 在审查后执行。

### D-074 — 0.6.1 发布收口：不可变十附件与保留限制

- 日期：2026-09-11。
- 决定：v0.6.1 已从 source SHA
  `7ad7c29ecda5d9e867fdde0fe3fefd5c42d3ab1b` 完成三目标、十附件不可变发布及
  公网回读；README 与既有网站已切到该公开版本。其 tag、附件和历史证据保持
  不可变。
- 保留边界：UOS 真机安装/启动/功能仍为 `OWNER_POST_RELEASE`；旧版本已安装升级
  与两小时 installed soak 仍为 `OWNER_EXCLUDED`；未执行的真实账号与可选 iMessage
  验收仍按 `LIVE_NOT_RUN` 记录。发布完成不把这些项目改写为 PASS。
- 后果：`docs/0.6.1/PUBLIC_COPY.md` 与
  `docs/PUBLICATION_MANIFEST_0.6.1.md` 是公开事实入口；原 source-phase 文档改为
  已发布记录，不再显示 v0.6.0 是当前下载。

### D-075 — 2026-09-12 上游复核：暂不启动 0.6.2，先收紧公开仓库隐私

- 日期：2026-09-12。
- 决定：Owner 授权更新文档、记忆和 token/隐私修复，但明确不发布新版本。官方
  DSH `0.1.5-rc.2` 仍在 npm `next`，相对 rc.1 是四个反馈/文件展示类提交，发现的
  cohort 拓扑仍为 279 个包；没有识别出要求紧急全流程发布的核心修复。因此保留
  v0.6.1，不建立或发布 0.6.2 候选。
- 隐私：Penglai 继续固定 `DSH_TELEMETRY_DISABLED=1` 且不传 telemetry mode/URL。
  上游反馈弹窗关于附带当前会话记录的通用文案不符合本地-only 部署表达；未来采用
  前必须让文案与真实传输一致、关闭入口，或完成独立同意/目的地/字段/retention
  设计和验收。公开仓库的 secret scanner、evidence 与启动错误脱敏补齐现代 `sk-`、
  GitHub、Slack、Telegram、Authorization 与命名 token 字段。
- 后果：完整复核见 `docs/UPSTREAM_REVIEW_2026-09-12.md`。以后如果采用 rc.2、
  后续 DSH 或 dsh-im 能力，必须原子迁移完整 cohort，并重跑 source、closure、
  profile/plugin、native、publication 与 public readback；禁止只换部分包或安装包。

### D-076 — 0.6.2 采用 DSH rc.2，恢复升级并完成全流程发布

- 日期：2026-09-12。
- 决定：Owner 授权 Penglai 0.6.2 采用官方 DSH `0.1.5-rc.2` 完整 279 包 npm
  cohort，完成开发、修复、正常测试、PR/`main` 合并、三目标构建、不可变发布、
  README/既有官网更新与公开回读。反馈功能保留，但必须如实表明只保存在本机且不
  上传会话内容；公开证据、文档与日志必须脱敏。
- 升级：恢复并强制 Apple Silicon 与 Windows x64 的 0.6.1 到 0.6.2 安装版升级
  验收；逐项保留 DSH 设置、会话、插件启用状态与记忆数据。两小时安装版测试仍为
  `OWNER_EXCLUDED`。
- UOS：发布一个自带 Electron、Node、完整 DSH、全部第一方插件、Office、Memory、
  Mnemon 与本地依赖的完整 `loongarch64` 安装包。包、ABI 与闭包必须在发布前通过；
  真机安装、启动、界面、文件选择器、休眠恢复与功能仍为 `OWNER_POST_RELEASE`，
  由 Owner 在发布后测试。公开说明 `libatomic1` 依赖、`bubblewrap` 建议、龙芯无
  MOSS、iMessage 仅 Mac、Electron 31 已停止维护与上述真机待验边界。
- 体验：README 与官网改为亲切、笃定、面向普通用户的中英文表达，减少工程报告式
  堆砌，但不得弱化安全边界或虚构公开/真机证据。

### D-077 — 0.6.3 立即适配 DSH 0.1.6-alpha.2，合并后停在三端发布前

- 日期：2026-09-18。
- 决定：不等待 rc；Penglai 0.6.3 原子采用官方 DSH `0.1.6-alpha.2`、tag
  `dsh-v0.1.6-alpha.2`、commit `ddefc45fbc7f8e46dd73185e68295696d1297887`
  的完整 307 包 cohort，并固定独立发布的六个 LibreOffice Kit 平台包。
- 范围：完成源码、lockfile、runtime/profile、Session Controller、DSH Home、
  全部第一方插件、Plugin Center、隐私边界、发布合同、确定性门禁、PR 与 `main`
  合并。DSH session log 与 free-form plugin manager 默认关闭，Penglai 只保留签名
  catalog 安装路径。
- 停止点：不触发三目标 native candidate、安装/升级验收、publish-release 或官网
  部署。Apple Silicon/Windows 的 0.6.2 到 0.6.3 安装升级、三端安装包、UOS native
  与公网不可变回读均保持 `NOT_RUN` 或 `OWNER_POST_RELEASE`，不得从源码门禁推导 PASS。
- 公开边界：v0.6.2 仍是当前公开版本；README 与官网继续指向 v0.6.2，直到未来
  v0.6.3 不可变附件发布并完成公网回读。

### D-078 — 0.6.3 移除 LibreOffice、PDF/办公、预算与主动陪伴

- 日期：2026-09-18。
- 决定：Owner 明确要求“不使用 LibreOffice，不做 PDF，不做办公插件，不做预算模块
  和主动陪伴模块，其他继续”。Memory 是 0.6.3 唯一 required-builtin 第一方功能
  插件；IM、ASR、TTS 随包但默认关闭。
- 实现边界：`packages/office`、`packages/budget`、`packages/companion` 与仅供 Office
  使用的 `image-size` stub 保留历史源码但退出 workspace 和构建；profile、catalog、
  Owner action、IM 命令与主动外发接口、Memory-Budget 耦合、插件 tarball、产品 SBOM、
  native staging 和验收均不得重新引入它们。Memory 授权资料只索引文本类格式，不解析
  PDF 或 OOXML；IM 收到这些文件时只作为 official DSH generic file，不生成 Office handle
  或调用 Office 工具。
- 上游边界：307 包 cohort 仍作为完整上游身份审计清单；DSH Office-to-PDF、document
  preview 与六个 LibreOffice Kit 包从 Penglai 产品运行闭包精确剪除。审计到上游包不
  等于随包或支持声明。

### D-079 — IM 默认启用，语音运行时随包但模型分离

- 日期：2026-09-18。
- 决定：Owner 明确确认 `@penglai/im` 必须随包安装并默认启用。该决定仅覆盖 D-078
  中“IM 默认关闭”的一句；Memory 仍是唯一 required-builtin，IM 仍可由用户停用。
  fresh loader inventory 必须反证 IM `active`，但任何 adapter、账号、授权或网络连接
  都不得自动创建。iMessage 仍是 Darwin-only 且通道默认关闭。
- 语音边界：ASR 与 MOSS-TTS 插件、UI、服务及受支持目标的推理运行时随包且默认
  关闭；SenseVoice/MOSS 模型权重不随包，须按固定 revision、大小和 SHA-256 下载或
  导入。ASR 的 Sherpa/WASM runtime 随三目标包；MOSS 的 ONNX Runtime 与
  SentencePiece 只随 Mac/Windows 目标包。UOS LoongArch 因没有受支持的
  `onnxruntime-node` 原生引擎而不可启用 MOSS-TTS。

### D-080 — 0.6.3 最终发布范围：旧版安装升级 OWNER_EXCLUDED

- 日期：2026-09-19。
- 决定：Owner 明确要求 0.6.3 发布不再考虑 0.6.2 到 0.6.3 的真实安装版升级。
  `verify:upgrade-uninstall` 从 hard release gate 移出并标记 `OWNER_EXCLUDED`；native
  workflow 不下载旧安装器、不执行升级，也不得把未运行升级写成 PASS。
- 仍为硬门禁：Apple Silicon / Windows x64 的 fresh install、首次启动、重启、
  引导/第一方插件兼容、默认卸载；UOS `.deb` 的 package/ABI/runtime/closure；同一 clean
  `main` SHA 的 source/native aggregate；不可变发布与公网 byte readback。
- 历史边界：`UPGRADE_SOURCES.json` 继续保留不可变 v0.6.2 release/asset/update-sequence
  pin，供 updater identity 与未来历史验证使用，但这些 pin 不等于本版升级验收。
- 本决议同时确认当前 0.6.3 已采用 exact official DSH alpha.2 plugin manager 作为唯一
  mutable profile package backend；D-077 中“关闭 free-form manager”与“合并 main 后停止”
  的旧执行边界不再适用于当前 0.6.3 发布流程。

### D-081 — 0.6.5 修复发布：微信通道、辅助更新与验证层，并完成全流程公开

- 日期：2026-09-18 授权；2026-09-20 发布收口。
- 决定：Owner 授权 **Penglai 0.6.5** 在不变的官方 DSH `0.1.6-alpha.2` / tag
  `dsh-v0.1.6-alpha.2` / commit `ddefc45fbc7f8e46dd73185e68295696d1297887`
  307 包 cohort 上做修复发布：修好自 0.5.x 起冻结的微信 iLink 连接、0.6.0 起
  失效的辅助更新检查，以及本应发现这两者的验证层。不新增能力，不召回任何
  已排除模块。
- 范围：Source CI 与 CodeQL 通过后合并 `main`；同一干净 source SHA
  `eb90f494d6ccd8f3fe7f29ffc5007b8ada94be4a` 构建 `darwin-aarch64`、
  `win32-x86_64`、`linux-loong64` 三端；Mac/Windows 完成 fresh install →
  restart → default uninstall；UOS `.deb` 完成 package/ABI/runtime/closure
  验证；发布 `release-contract.json` 精确十项附件并完成公网逐字节回读；随后
  更新 README 与双语官网并部署回读。
- 保留边界：`0.6.3 → 0.6.5` 真实安装版升级与两小时 installed soak 均为
  `OWNER_EXCLUDED`，不得标 PASS。UOS 真机安装/启动/UI/文件选择器/休眠恢复/
  模型会话为 `OWNER_POST_RELEASE`，不得用包/ABI 证据冒充真机 PASS。macOS 未
  公证，Windows 无 Authenticode。
- 结果：v0.6.5 于 2026-09-20T07:00:58Z 不可变发布，十项附件公网回读
  `PUBLIC_READBACK_PASS`，draft seal 与 public seal 一致；Cloudflare Pages 与
  GitHub Pages 双站部署回读一致。构建源码 SHA、每项资产大小与 SHA-256 见
  `docs/PUBLICATION_MANIFEST_0.6.5.md`。
- 后果：v0.6.5 及其 tag、附件与历史证据保持不可变。`docs/PUBLICATION_0.6.5.md`
  与 `docs/PUBLICATION_MANIFEST_0.6.5.md` 是公开事实入口。D-080 及更早决议中
  “当前公开版本为 0.6.3”之类的时点表述以本决议为准。

### D-082 — Penglai 0.6.6 DSH 0.1.7 and first-party plugin scope

- Date: 2026-09-22. Owner direction in the current task; implementation and release evidence are pending.
- Move the **whole** official DSH npm cohort to `0.1.7-alpha.2` (`dsh-v0.1.7-alpha.2`, `00102833dfaee1da9f48a3a8eae9d34005a75218`) in one dependency graph. The source and official npm registry currently contain 309 DSH, nine vendor and five native-system packages, 323 audited packages total. The audit ledger is not the installer runtime closure.
- Adapt and verify every Penglai first-party plugin except Office, including IM, Memory, Context, ASR, MOSS-TTS, Plugin Center, reference/pilot, Budget and Companion. This supersedes D-078's 0.6.3 through 0.6.5 Budget/Companion exclusion **for 0.6.6 only**. Office, LibreOffice and PDF/OOXML processing remain excluded. Budget and Companion are default off until their privacy, workspace and unattended-action gates pass. One official DSH agent/session core and one Penglai IM runtime remain mandatory.
- Treat `@xmanrui/dsh-im` `v4.25.0` as a source reference, not a runtime dependency. Audit its channel, delivery, prompt-injection and workspace fixes against Penglai's own routing, authorization and idempotency semantics. Do not inherit its new Email/Matrix channels or default-on reasoning traces merely by version matching.
- Preserve 0.6.5 tag, release assets, docs and public download claims. 0.6.6 publication, native target acceptance, installed behavior and public readback remain `NOT_RUN` until their own evidence exists. Use the current three targets unless an explicit later release decision changes them; do not infer UOS native PASS from package checks.

### D-083 — 停止维护蓬莱，0.6.6 为最后版本

- 日期：2026-12-23。Owner 决定。
- 决定：停止功能、依赖、安全和支持工作；0.6.6 是最后一个公开版本。代码、tag 和 Release 附件按原样保留。
- 原因：官方 DSH 已于 2026-09-29 发布桌面版，并有自己的插件管理；个人维护跟不上上游速度，继续发行会让用户停在更旧的版本。
- 后果：README、SECURITY、网站改为停止维护说明；外部漂移探针取消每日定时，只保留手动运行；漏洞报告不再接收。源码 CI 的 advisory 审计改为只报告、不拦截；2026-12-23 审计生产依赖已有 86 条已知公告（1 条严重、31 条高危），不再修复。

## Superseded


已从执行面移出的决议正文：`D-014`、`D-020`、`D-021`、`D-025`、`D-030`。它们仍保留编号以便审计，但不得再当当前产品合同。

- 旧“Keychain 是 R2 必选 credentials provider”由 D-005 取代；旧Keychain迁移方案又由D-035取代。
- 旧“飞书 App 配置后必须走 OAuth Device Flow 才能建立基础 bot”由 D-016 取代。
- 旧“当前R2必须Developer ID/notarization才结束”和旧单机ad-hoc目标由D-034取代。
- alpha.1/alpha.2/alpha.3的READY、artifact hash、closure、soak或live声明不继承到0.5。
- D-033/D-038 的三平台 0.5.0 首发要求由 D-054 取代；跨平台工程保留为后续路线。
- D-071 的 0.6.1 四端要求由 D-073 取代；D-071 其余授权仍有效。
- 旧“0.5私聊文本only”由D-041取代；旧“Voice/Memory只留台账”由D-041/D-042取代。

## Deferred

- 微信/飞书群聊、视频与未通过 live 验收的富卡片；普通会话输入框的通用文档 Turn 等待 official DSH file block。
- 任一平台在缺少对应 live evidence 时的公开“全部支持”声明；图片/文件/音频/Markdown/线程/群聊能力在没有证据前保持 `false`。
- browser/CUA、Companion无人值守高权限工具。
- 任意第三方在线插件市场和远程代码下载。
- silent auto-update、Mac App Store、Microsoft Store、Developer ID/notarization、Windows Authenticode。
- Linux amd64 与 Windows ARM（统信 UOS 20 专业版 1070 `linux-loong64` 由 D-070 纳入 0.6.0，不再延期；不是 V25）。
- 云账户、遥测、跨设备同步、Penglai 托管飞书应用。
- 飞书 user OAuth/Device Flow，直到出现明确 user-scope 功能。

## Rejected

- 自制控制面、第二 Agent runtime、第二主聊天 UI。
- 全局 Node/DSH/PATH 或 repo `node_modules` fallback。
- 独立 BYOK/模型 gateway。
- desired ledger 冒充 loader inventory。
- 微信/飞书各自直接连接 Agent。
- Keychain、MemoryVault、env 或 SQLite 作为本版生产 secret path。
- 飞书假二维码或用户 OAuth Device Flow 冒充 bot 基础连接。
- mock、浅层测试或绿色 CI 代替 installed/live。
- ad-hoc/not notarized artifact 被误称为已公证或 Developer ID 签名。
- 0.4.1数据自动迁移/删除，或卸载器递归Workspace/legacy。
- 未验签updater、可变feed、回退/重放，或无Developer ID却宣传silent auto-update。
- cross/translated/emulated结果冒充native平台通过。
- 未经 Owner 明确授权修改开源仓库、tag、Release或更新channel。
