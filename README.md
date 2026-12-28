# @qoder-ai/dsh-qoder-bots

[![npm version](https://img.shields.io/npm/v/@qoder-ai/dsh-qoder-bots)](https://www.npmjs.com/package/@qoder-ai/dsh-qoder-bots)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Qoder Cloud Bots 常驻工作台**是一个面向 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（`dsh`）的 **7×24 常驻云端 AI 团队**插件。它对接 [Qoder Cloud Agents](https://docs.qoder.com/zh/qoder/qbot) Managed API（`/api/v1/cloud`），通过声明式 Bundle 叠合（[`cordis.patch.yml`](./cordis.patch.yml)）在**不占用普通工作区会话列表、不在常规聊天输入框注入任何冗余开关**的前提下，提供四个互补入口：

- **🤖 独立一级应用 `Bots`（左侧主导航栏）**：拥有专属持久化共享云电脑（`runtime_mode: "shared"` + 每 Bot 独立 `slot_id` 虚拟桌面槽位）、**右侧常驻云电脑实时视口（`@novnc/novnc` 实时桌面原地观看与一键「人工接管 / 交还控制」、BYOC 签名直连 `<iframe>` 内嵌、实时终端执行画面）**、Bot 置顶与一键暂停/恢复、划词精准引用、长期记忆在线编辑及 7×24 定时巡检收件箱。
- **🎯 按名委派工具（`ask_qoder_bot`）**：在普通本地会话中直接点名任意云端专家 Bot 或 Multi-Bot Team（如 `web-operator`、`code-reviewer`），自动挂载其专属记忆库与当前 Git 仓库异步执行并回传结论。
- **🧵 并行子代理（`subagent_qoder_bots`）**：支持在普通会话中以 `@<Bot名称或内置模板>` 前缀同时向多个不同职责的云端 Bot 并行分发子任务（目标模板未创建时自动开通并绑定记忆库）。
- **⌨️ 全生命周期斜杠命令（`/qoder-bot`）**：在 Web、桌面客户端或 CLI 一站式管理云电脑环境、Bot 创建/组队/暂停恢复、长期记忆读写、Copy-on-Write Dream 记忆蒸馏回滚及离线巡检报告。

![7×24 常驻云端的 Qoder Bot AI 团队 × 专属云电脑与长期记忆](./docs/images/bots-cloud-computer-hero.svg)

| 架构解耦方式 | 云电脑与桌面隔离 | 模型选模策略 | 普通工作区侵入度 | 本机网络要求 |
| :---: | :---: | :---: | :---: | :---: |
| **零源码 Fork**（`cordis.patch.yml`） | **共享云电脑** `runtime_mode: "shared"` + **`slot_id` 独立桌面** | **默认 `Auto` 智能路由** + 实时 `/models` 目录回退 | **0 侵入**（独立 `qoder-bots` 路由，可与原生预设同开） | **仅需 HTTPS 出向 + SSE**（免公网入站） |

---

## 目录

- [一、适用场景与 Qoder 系列插件选型对比](#一适用场景与-qoder-系列插件选型对比)
- [二、能力全景地图与核心配额边界](#二能力全景地图与核心配额边界)
- [三、快速上手（安装、一键免重启配置 PAT、工作台与委派）](#三快速上手安装一键免重启配置-pat工作台与委派)
- [四、系统架构、核心协议与计费续存规则](#四系统架构核心协议与计费续存规则)
- [五、二次开发、测试与发版指南](#五二次开发测试与发版指南)
- [六、常见故障排查与资源清理速查](#六常见故障排查与资源清理速查)

---

## 一、适用场景与 Qoder 系列插件选型对比

### 1. 典型使用场景

- **拥有专属云电脑的常驻数字员工（`Bots` 工作台）**：不消耗本机 CPU/内存资源，让 `web-operator`、`data-analyst` 等常驻云电脑完成网页巡检、表单操作、Python 数据清洗出图与资料整理；合上笔记本或关机后云端任务照常推进。
- **多角色职责分工与跨 Bot 任务转交（`delegate_to_bot` & `Coordinator + Advisor`）**：为不同职责创建专家 Bot——可在主对话中通过 `@Bot名` 让当前 Bot 调用 `delegate_to_bot` 把整理好的检查清单转交给 `code-reviewer` 核对（消息下方自动生成 **「已转给 `<Bot>` · 查看对话」** 一键跳转卡片），也可一键组建带 `Advisor` 的 Multi-Bot Team 并行拆解复合目标。
- **跨会话持久记忆与安全蒸馏（`MemoryStore` + Copy-on-Write `Dream`）**：每个托管 Bot 自动绑定独立云端 `MemoryStore`（挂载于沙箱 `/data/.agent/awareness/`），记住项目约定与个人偏好；记忆膨胀时可一键启动 `Dream` 蒸馏，先逐文件预览 Markdown Diff 再原子切库，随时支持秒级回滚上一快照。
- **7×24 定时自动跟进与离线收件箱（`Deployments`）**：在工作台或直接用自然语言交代巡检范围、五段 POSIX Cron 频率与时区（如「每周一至周五 09:00 汇总新提交风险」），Bot 自动建立云端定时跟进；运行报告汇聚至「收件箱」，点击「接续对话」即可在对应会话内追问。
- **高敏门禁审批与云电脑面板内原地人工接管（`Needs Approval` + 原地 noVNC 接管）**：开启 `gated` 门禁后，云电脑内 `Bash`、`Write`、`Edit` 操作均须在对话或收件箱中人工批准（同一次请求全局单次消费）；遇到目标网站登录、2FA 或验证码时，右侧云电脑面板默认以「观看中」实时呈现远程桌面（或内嵌 BYOC 签名直连 `<iframe>`），直接点击面板右上角 **「人工接管」** 即可在原地键鼠操作而无需跳出工作台新开页面，验证完成后点击 **「交还控制」** 即可让 Bot 无缝续跑。

### 2. Qoder 系列三款 DSH 插件选型对比

| 维度 | `@qoder-ai/dsh-qoder-bots`<br>（**常驻 Bot 空间 · 本仓库**） | `@qoder-ai/dsh-agent-qoder-cloud-agents`<br>（[端云协同内核驱动](https://github.com/QoderAI/dsh-agent-qoder-cloud-agents)） | `@qoder-ai/dsh-qoder-cloud-agents`<br>（[纯云端沙箱模式](https://github.com/QoderAI/dsh-qoder-cloud-agents)） |
| --- | --- | --- | --- |
| **核心产品形态** | **独立一级应用 `Bots` + 8 大专家人设 + 跨 Bot 转交/组队 + 持久记忆 + 7×24 巡检** | 接管普通会话内核：`📁 本地工作区`（本机 0 ms 直跑 + 合盖接力）+ `☁️ 云同步工作区` + `Qoder Chat` | 在普通会话新增「云端模式」开关与单个托管云代理子任务委派 |
| **云端执行与存储** | **持久化共享云电脑**（`runtime_mode: "shared"` + `slot_id` 桌面隔离）+ 每 Bot 独立 **`MemoryStore`** | 日常 `self_hosted` 本机执行；云工作区基于 **Agentic Storage**（`/mnt/buckets/workspace`）多会话共享 | 会话级托管云容器（`/data/workspace`），挂载远端 Git 分支 |
| **默认模型策略** | **默认 `Auto` 按任务自动路由**（支持工作台按 Bot 单独指定 `/models` 模型） | 按预设过滤实时 `/models` + `Auto` + 推理档位（`Low..Max`） | 自动从 `/models` 选取可用模型（优先 `ultimate` / `auto`） |
| **DSH 宿主版本** | **`>=0.2.0-0 <0.4.0`**（兼容 `0.2.x` 与 `0.3.x`） | `>=0.3.0-rc.1 <=0.3.0-rc.4` | `>=0.2.0-0 <0.4.0` |
| **同 Profile 共存性** | **✓ 可与任意插件同 Profile 并存**（注册独立 `qoder-bots` 路由与独立侧边栏应用，不覆盖 `qoder-cloud-agents`） | 与 `@qoder-ai/dsh-qoder-cloud-agents` 共享 `qoder-cloud-agents` 路由（两者勿同 Profile 混装） | 与 `@qoder-ai/dsh-agent-qoder-cloud-agents` 互斥；**可与本插件并存** |

---

## 二、能力全景地图与核心配额边界

![能力全景地图：dsh-qoder-bots 常驻 Bot 空间 vs DSH 原生工作区](./docs/images/capability-map.svg)

| 能力域 | 核心实现与交互特性 | 确切配额、阈值与运维边界 |
| --- | --- | --- |
| **持久化云电脑与虚拟桌面隔离** | 优先选用或一键开通 `runtime_mode: "shared"` 共享云电脑，按 `slot_id`（`bot_<id>`，最长 `96` 字符）隔离各 Bot 桌面；支持并排拖拽分屏（`32%–65%`）与全屏切换 | 默认空闲休眠阈值 **`3,600 s`（1 小时）**（API 可配置范围 **`600 s – 86,400 s`**）；官方默认托管云电脑规格为 **4 核 8 GB 内存、30 GB 存储** |
| **默认 `Auto` 选模与 `/models` 动态回退** | 对齐官方 Qoder Bot 默认 **`auto`** 路由策略；工作台新建/编辑 Bot 实时展示 `/models` 启用目录；服务端拒绝首个自动候选模型时自动降级重试 | 单次拉取最多 **`100` 个模型条目**；显式配置模型支持按 `id` 或 `display_name`（忽略大小写）匹配，校验前置在创建 `MemoryStore` 之前防孤儿资源泄漏 |
| **多模态附件上传与在线文件预览** | 支持点击选择、拖放或剪贴板直接粘贴图片与文件；图片以 `file_id` / Base64 直传视觉输入，文档经 Files API 挂载至 `/mnt/session/uploads/` | 工作台单次发送上限：**最多 `10` 个附件、累计 `≤ 10 MB`**；子代理单文件上传上限 **`30 MB`**（内联图片 Base64 阈值 `≤ 3.5 MB`）；在线文本预览 **`≤ 1 MB` / `32,000` 字符**，CSV/TSV 表格预览 **`100` 行 × `32` 列** |
| **8 大专家模板、跨 Bot 转交与协作组** | 内置 `web-operator`、`general-coder`、`code-reviewer`、`deep-researcher`、`data-analyst`、`field-monitor`、`incident-commander`、`structured-extractor`；支持 `delegate_to_bot` 转交与 `Coordinator + Advisor` 组队 | Bot / Team 名称上限 **`64` 字符**；Qoder Cloud `multiagent` 嵌套深度上限为 **`1` 层**（Team 成员不可再是 Team；`delegate_to_bot` 内禁止递归套娃调用防死循环） |
| **Bot 生命周期治理（置顶 / 暂停恢复 / 划词引用）** | 左侧 Bot 列表支持置顶排序；消息支持划词精准引用（无选区回退全文）与 `@` 引用（Bot / 产物 / 最近 `5` 条消息）；`⌘K / Ctrl+K` 全局检索 | Bot 列表最多固定 **`50` 个**，任务列表每 Bot 最多固定 **`100` 个**，全局搜索匹配最近 **`20` 条**当前对话消息；**暂停 Bot** 会同步取消运行中会话并暂停其名下活跃定时巡检，**恢复 Bot** 按记录精准还原原活跃巡检 |
| **长期记忆与 Copy-on-Write Dream** | 在线 Markdown 编辑（`⌘S / Ctrl+S`）、实时预览、差异对比与最近 `20` 个历史版本回溯（`content_sha256` 乐观锁防并发覆盖）；Dream 蒸馏支持按文件勾选合并 | 单 Bot 记忆操作经进程内 `withMemoryLock` 串行保护；Dream 单次最多喂入该 Bot 最近 **`100` 个会话**（默认 `20` 个），切库时自动同步更新该 Bot 名下所有活跃 `Deployments` 的记忆库引用 |
| **7×24 定时巡检与主动收件箱** | 支持工作台表单、`/qoder-bot routine` 或对话内自然语言（`manage_bot_routine`）创建五段 POSIX Cron 或手动巡检；收件箱聚合全局待审批项与最近运行报告 | 标准 **5 段 POSIX Cron**（默认时区 `Asia/Shanghai`，本地实时预览未来 `3` 次触发时间）；收件箱默认拉取最近 **`20` 条**运行记录，本地保留最近 **`500` 条**已读标记 |

![并排查看 Bot 回复和交付文件](./docs/images/1-bots-workspace-cloud-computer.png)

![审批操作和外部接管入口](./docs/images/2-needs-approval-and-takeover.png)

---

## 三、快速上手（安装、一键免重启配置 PAT、工作台与委派）

### 1. 环境前置要求

- **Node.js**：`>=22`（及 `npm`）
- **DeepSeek Harness（`dsh`）**：`>=0.2.0-0 <0.4.0`（兼容 `0.2.x` 与 `0.3.x`，可通过 `dsh --version` 查看）
- **Qoder 个人访问令牌（PAT）**：国际站在 [qoder.com/account/integrations](https://qoder.com/account/integrations)、中国站在 [qoder.com.cn/account/integrations](https://qoder.com.cn/account/integrations) 创建，形如 `pt-…`。
- **可选代码仓库令牌（`QODER_GIT_TOKEN`）**：仅当通过 `ask_qoder_bot`、`subagent_qoder_bots` 或定时巡检自动挂载私有 Git 仓库并在云端 `git push` 结果分支时才需要（GitHub 授予 `Contents` 读写或 `repo`；GitLab / Gitee 授予读写权限并配置 `gitUsername`）。

> **企业组织权限提醒**：出于企业安全合规要求，Qoder Bot 对部分企业账号默认关闭。若提示无权限或企业暂未开放，请由企业管理员在 **Qoder 企业管理后台 → 组织 → 客户端功能管控** 中为对应成员开启权限。

### 2. 安装插件

#### 方式 A：直接从 npm 安装到指定 Profile（推荐）

```bash
dsh plugin --profile web add @qoder-ai/dsh-qoder-bots@latest
```

（也可在 DSH Web / Mac / Windows 客户端进入 **「侧边栏 → 插件 → 安装插件」**，填入 `@qoder-ai/dsh-qoder-bots` 或离线 `.tgz` 包的本机绝对路径。）

#### 方式 B：从源码构建离线 `.tgz` 安装包

```bash
git clone https://github.com/QoderAI/dsh-qoder-bots.git
cd dsh-qoder-bots
npm ci
npm pack
# 生成 qoder-ai-dsh-qoder-bots-0.1.7.tgz，放到固定目录后使用绝对路径添加：
dsh plugin --profile web add ~/dsh-plugins/qoder-ai-dsh-qoder-bots-0.1.7.tgz
```

首次安装插件后重启 `dsh web`（或完全退出重开桌面客户端）即可在左侧主导航看到 **`Bots`** 图标。

### 3. 配置 Qoder PAT 凭据（支持界面内一键粘贴即连，免重启）

任选以下一种方式配置凭据：

1. **工作台内一键跳转 + 剪贴板粘贴即连（推荐，免重启）**：
   - 点击左侧导航 **`Bots`**，点击 **「前往 Qoder 生成令牌」**（自动匹配国际站 `qoder.com` 或中国站 `qoder.com.cn`）创建并复制 `pt-…` 令牌；
   - 切回工作台点击 **「粘贴剪贴板并连接」**（或在输入框直接按 `⌘V / Ctrl+V`，支持自动识别裸 `pt-…`、`Bearer pt-…` 或 `export QODER_PAT="pt-…"`），插件会自动探测所属站点区域、清理失效旧环境缓存并安全持久化至 DSH 凭据库。
2. **环境变量或 `~/.dsh/.env` 预配置**（自动兼容本机已有的 `QODER_PAT`、`QODER_PERSONAL_ACCESS_TOKEN`、`QODER_ACCESS_TOKEN` 及 `QODER_BASE_URL`）：

   ```bash
   mkdir -p ~/.dsh
   cat >> ~/.dsh/.env <<'EOF'
   QODER_PAT=pt-<your-personal-access-token>
   QODER_GIT_TOKEN=<your-optional-git-token>
   EOF
   chmod 600 ~/.dsh/.env
   ```

3. **可选 Profile 高级配置**（编辑 `~/.dsh/profiles/web/cordis.patch.yml`，注意 Patch 会整体替换该插件的 `config` 段）：

   ```yaml
   - id: qoder-bots
     name: '@qoder-ai/dsh-qoder-bots'
     config:
       baseURL: https://api.qoder.com/api/v1/cloud   # 中国站填 https://api.qoder.com.cn/api/v1/cloud
       environmentId: env_xxx                        # 不填：优先选用共享云电脑（runtime_mode=shared）或自动创建
       botId: agent_xxx                              # 不填：自动选择或新建默认 Bot
       defaultTemplate: general-coder
       # model: auto                                 # 不填：默认按官方 Auto 路由从 /models 选取可用模型
       autoMemory: true                              # 自动为每个托管 Bot 创建并挂载持久 MemoryStore
       repository: auto                              # auto | none（委派/巡检时是否自动挂载当前 git origin）
       gitUsername: your-git-user                    # 非 GitHub 私有 Git 平台配置用户名
       branchPrefix: qoder-bots/
       toolConfirmation: allow                       # 子代理后台委派遇到 always_ask 时的默认策略（allow | deny）
       archiveOnFinish: false                        # true：单次子代理委派结束后归档临时云端 session
       timeoutMs: 7200000                            # 单次委派超时上限（默认 2 小时）
       streamReconcileIntervalMs: 2500               # SSE 静默触发 REST 事件对账的间隔（毫秒）
   ```

### 4. `Bots` 独立工作台五面板操作指南

| 面板 / 交互 | 核心操作 | 产出与体验保障 |
| --- | --- | --- |
| **Bot 列表与云电脑选择**（左侧栏） | 搜索、**置顶/取消置顶** Bot；点击「新建 Bot」（默认 `Auto` 模型，可按需从 `/models` 下拉指定、配置敏感操作审批、Cloud Chrome、技能与凭据库）或点击「组队」创建 `Coordinator + Advisor` 协作组；底部切换或一键「开通云电脑」 | 每个 Bot 输入草稿按 `Bot + 任务` 独立保留；顶部工具栏支持一键**暂停 / 恢复**当前 Bot 及 `⌘K / Ctrl+K` 全局快速查找 |
| **对话与并排云电脑**（`对话` + 右侧 `云电脑`） | 发送指令与附件；输入 `@` 引用其他 Bot、交付文件或最近消息；**选中回复中的某几段文字点击「引用回复」可逐段精准引用到输入框**；收到跨 Bot 转交结果时点击 **「已转给 `<Bot>` · 查看对话」** 直达接收方任务 | 右侧「云电脑」顶部常驻**实时桌面/终端视口**：支持 `@novnc/novnc` 实时桌面观看与一键原地 **「人工接管 / 交还控制」**（兼容 `DesktopGateway` 签名流、本地零密钥泄漏 `LiveStreamProxy` 桥接与 BYOC 直连 `<iframe>`），未启动桌面时实时同步终端步骤、协作子线程与交付文件 |
| **多任务管理与用量提醒**（`任务`） | 查看主任务与独立任务、固定常用任务、按状态筛选或按 `Credits` 用量从高到低排序；支持设置本标签页的「会话用量提醒」与「单轮超时分钟数」 | 各独立任务拥有隔离会话上下文，同时共享同一个 Bot 的长期 `MemoryStore`；仅空闲独立任务允许单独归档，避免误删主任务 |
| **长期记忆与 Dream 蒸馏**（`记忆`） | 浏览/新建 `/data/.agent/awareness/` 下的 Markdown 记忆文件，`⌘S / Ctrl+S` 保存，切换「预览 / 差异 / 历史版本」；点击「整理记忆」运行 Copy-on-Write Dream 并按文件勾选应用 | `content_sha256` 摘要校验防止多端并发写覆盖；Dream 永不原地篡改旧库，异常结果可一键秒级回滚至上一快照 |
| **定时任务与主动收件箱**（`定时任务` · `收件箱`） | 选择高频预设或自定义 5 段 POSIX Cron + 时区创建云端巡检，实时预览最近 3 次触发时间；在「收件箱」集中处理全部 Bot 的 `Needs Approval` 审批与未读巡检报告 | 巡检由云端 `Deployments` 独立调度，本机休眠关机不受影响；收件箱报告点击「接续对话」即可无缝跳入该次巡检会话继续追问 |

![记忆编辑、版本和差异预览](./docs/images/3-memory-and-dream.png)

![计划和执行时间预览](./docs/images/4-cloud-routines-and-team.png)

![收件箱与运行记录](./docs/images/5-proactive-inbox-runs.png)

![按任务切换、固定和筛选](./docs/images/5-workspace-tasks.png)

### 5. 普通会话按名委派、并行子代理与 `/qoder-bot` 斜杠命令

在普通本地开发会话中，可随时点名调用云端 Bot 团队协同工作：

```text
# 1. 按名点将单个专家 Bot 或协作组（目标模板不存在时自动创建并绑定记忆库）
用 ask_qoder_bot 让 web-operator 打开 https://example.org 检查首屏加载状态并汇报结论。

# 2. 并行分发给多个不同职责的云端 Bot 异步执行
用 subagent_qoder_bots 并行执行：
1. @code-reviewer 审查最近一次提交的并发锁与权限边界
2. @deep-researcher 汇总依赖库最新安全公告并给出升级建议
```

全功能斜杠命令速查（Web / 桌面端聊天框与 CLI 通用）：

| 斜杠命令 | 功能说明 |
| --- | --- |
| `/qoder-bot` | 查看当前网关、环境、激活的 Bot / Team（含暂停标记与模型）及活跃定时巡检统计 |
| `/qoder-bot list` · `/qoder-bot templates` | 列出账号下全部 Bot / Team（含模型、记忆库与回滚快照）或查看 8 大内置专家模板 |
| `/qoder-bot create <template> [name]` | 基于内置模板创建新 Bot 及其专属云端 `MemoryStore` 并设为当前激活 Bot |
| `/qoder-bot team create <name> <m1,m2,...>` | 组建 `Coordinator + Advisor` 多 Bot 协作团队（缺失的内置模板成员会自动开通） |
| `/qoder-bot use <id\|name>` | 切换当前默认激活的 Bot 或 Team 并持久化至 Profile |
| `/qoder-bot pause [bot]` · `/qoder-bot resume [bot]` | **暂停指定或当前 Bot**（同步取消运行中会话并暂停活跃定时巡检）或**恢复 Bot**（还原原活跃巡检） |
| `/qoder-bot memory [bot] [path]` | 列出 Bot 记忆库文件目录，或读取指定路径的 Markdown 记忆正文 |
| `/qoder-bot memory write <path> "<markdown>"` / `delete <path\|mem_id>` | 新建、更新或删除当前激活 Bot 记忆库中的 Markdown 条目 |
| `/qoder-bot dream [start\|apply\|rollback\|list] [bot]` | 启动 Copy-on-Write Dream 记忆蒸馏、应用已完成的新记忆库或秒级回滚上一快照 |
| `/qoder-bot routine [list\|create\|pause\|unpause\|run\|archive]` | 查询、创建（5 段 Cron 或 `manual`）、暂停、恢复、立即触发或归档 7×24 云端巡检 |
| `/qoder-bot runs [drun_...\|routine]` | 查看离线巡检运行记录列表，或读取某次运行的完整交付报告、Credits 用量与产物清单 |
| `/qoder-bot env [<id\|name>]` · `/qoder-bot reset` | 列出/切换云电脑环境，或清除 Profile 中已保存的默认 Bot 与环境绑定 |

---

## 四、系统架构、核心协议与计费续存规则

![dsh-qoder-bots 三层系统拓扑与持久化共享云电脑架构](./docs/images/architecture-overview.svg)

### 1. 三层架构职责边界

1. **宿主四入口接入层（零侵入叠合）**
   - [`cordis.patch.yml`](./cordis.patch.yml) 仅向宿主注入 `qoder-bots` 主插件与 `subagent_qoder_bots` 子代理工具，**不停用原生 `agent-loop`、不替换默认模型预设**。
   - 前端工作台（[`src/ui/studio.jsx`](./src/ui/studio.jsx) 打包为 [`client.js`](./client.js)）挂载于独立 `sidebar.panellist` 一级槽位，通过同源鉴权接口 `/api/qoder-bots/*` 通信；截图与交付文件经 `/api/qoder-bots/file` 服务端流式代理下载，**永不向浏览器暴露 `QODER_PAT`**。
2. **核心编排、并发锁与客户端工具桥接层（`@qoder-ai/dsh-qoder-bots`）**
   - [`BotManager`](./src/bot-manager.ts) 统一管理 `/models` 动态选模回退（默认 `auto`）、每 Bot 记忆写锁（`withMemoryLock`）、`runtime_mode: "shared"` + `slot_id` 主会话复用，以及 `setBotPaused` 会话/巡检联动启停。
   - [`BotWorkspaceRunner`](./src/bot-workspace.ts) 在服务端维护独立后台事件跟随器与增量历史游标缓存（切换工作台标签页或刷新浏览器不会中断正在运行的回合），并桥接两项客户端 `custom` 工具：`manage_bot_routine`（自然语言创建/管控云端定时巡检）与 `delegate_to_bot`（跨 Bot 派生独立任务会话并写回跳转元数据）。
3. **云端控制面与持久化资源层（Qoder Cloud Agents `/api/v1/cloud`）**
   - 每个 Bot 对应一个携带 `metadata.dsh_bot = "true"` 的 Managed `Agent` + 独立 `MemoryStore` + 共享云电脑上的隔离 `slot_id` 会话；定时跟进对应云端托管 `Deployments`，彻底脱离本机在线状态独立运行。

### 2. 双通道防挂死事件对账、跨 Bot 转交与 CoW Dream 时序

![双通道事件对账、跨 Bot 转交/审批回环与 CoW Dream 记忆蒸馏时序](./docs/images/turn-lifecycle-and-dream.svg)

- **SSE + REST `2500 ms` 双通道游标去重对账（[`QoderCloudClient.followSessionEvents`](./src/client.ts)）**：
  针对新建极速会话或中间代理缓冲导致 SSE 漏推 `session.status_idle` 的场景，客户端在消费实时 SSE 流的同时，每当流静默达到 `streamReconcileIntervalMs`（默认 `2500 ms`）或连接提前断开时，自动通过 REST `listSessionEvents(id, signal, afterId)` 拉取已提交的持久化事件，并按 `event.id` 严格去重合并，彻底杜绝回合挂死与消息重复渲染。
- **跨标签页审批单次消费与并发提交互斥（[`LiveSessionTracker`](./src/live-tracker.ts)）**：
  `openingPrimary` 与 `submitting` 双锁保证多浏览器标签页同时对新建 Bot 发首条消息时只创建一个主会话；`Needs Approval` 请求通过 `registerPendingApproval` 统一托管，任一入口（对话卡片、主动收件箱或斜杠上下文）提交批准/拒绝后立即单次消费结算，杜绝跨会话串单或重复审批。
- **Copy-on-Write Dream 原子切库与秒级回滚（[`DreamManager`](./src/dreams.ts)）**：
  `POST /dreams` 读取当前 `storeA` 与近期会话生成全新的克隆输出库 `storeB`（绝不原地修改 `storeA`）。应用时先按 SHA-256 修订号核验文件级合并选择，再通过 `Agent.version` OCC 乐观锁原子更新 `dsh_prev_memory_store_id = storeA`、`dsh_memory_store_id = storeB`，并遍历该 Bot 名下全部活跃 `Deployments` 将挂载资源无缝切至 `storeB`；执行 `rollback` 时一键反向切回 `storeA`。

### 3. Qoder Bot Credits 计费构成与云电脑续存释放规则

根据 [Qoder Bot 官方计费及云电脑续存说明](https://docs.qoder.com/zh/qoder/qbot-cloud-retention)：

| 资源类别 | 计费与计量方式 | 运维与成本控制要点 |
| --- | --- | --- |
| **运行时 · 模型调用** | 按实际 Token 消耗与模型档位折算 `Credits`（模型调用失败不扣费） | 本插件默认采用 **`Auto`** 自动路由模型以平衡质量与成本；工作台顶部实时展示每个会话的 **`模型 Credits + 沙箱 Credits`** 明细，并可在「任务 → 用量与提醒」设置阈值提醒 |
| **运行时 · 沙箱云资源** | 仅在任务活跃执行期间按秒计量（暂停或空闲等待时不计沙箱运行费） | 暂时不用的 Bot 可点击工作台顶栏 **「暂停 Bot」**（或 `/qoder-bot pause`），一键停止活跃会话与定时巡检 |
| **休眠时 · 托管云电脑续存** | 账号存在至少 `1` 个 Bot 时分配持久化云电脑（4C8G / 30 GB，当前官方限时免费，后续以官方公告为准） | **高危释放提醒**：① **删除/归档最后一个托管 Bot** 或 ② **账号连续 30 天无可用 Credits**（或企业关闭权限满 30 天）时，Qoder 托管云电脑会被回收释放，**云电脑磁盘内未导出的文件无法恢复**（企业可信云电脑 / 自托管 BYOC 环境不会随删除最后一个 Bot 自动释放）。归档最后一个 Bot 前请务必在「云电脑 → 产物」下载需保留的文件 |

---

## 五、二次开发、测试与发版指南

### 1. 源码目录与模块职责

| 路径 | 核心职责 |
| --- | --- |
| [`cordis.patch.yml`](./cordis.patch.yml) | 声明式 Bundle 补丁：注入 `qoder-bots` 服务与 `subagent_qoder_bots` 子代理工具 |
| [`src/index.ts`](./src/index.ts) | 插件入口：多源 PAT 与站点解析、在线 `configureAuth`、子代理与 `ask_qoder_bot` 注册、`openLocalBot` 系统提示词记忆注入、HTTP 路由与 `/qoder-bot` 挂载 |
| [`src/client.ts`](./src/client.ts) | Qoder Cloud Agents Managed SDK 封装：环境与共享云电脑、`/models` 目录、Agents OCC 更新、MemoryStores 历史版本、Dreams、Files、Deployments 与 `followSessionEvents` 双通道流 |
| [`src/bot-manager.ts`](./src/bot-manager.ts) | Bot / Team 生命周期编排：默认 `Auto` 与 `/models` 候选回退、主云电脑 `slot_id` 复用与重置、记忆库并发锁、客户端工具热升级与 `setBotPaused` 暂停/恢复联动 |
| [`src/bot-handoff.ts`](./src/bot-handoff.ts) | `delegate_to_bot` 跨 Bot 任务转交实现：目标 Bot 解析、独立任务会话创建、防自委派/防递归守卫及步骤跳转元数据写回 |
| [`src/bot-workspace.ts`](./src/bot-workspace.ts) | 独立工作台后台会话引擎：消息与步骤链事件投影、多标签页防重锁、增量历史游标缓存与后台审批/工具回环 |
| [`src/routines.ts`](./src/routines.ts) / [`src/schedule.ts`](./src/schedule.ts) | 7×24 云端定时巡检（`Deployments`）、5 段 POSIX Cron 时区推算、离线收件箱报告提取与 `manage_bot_routine` 工具处理 |
| [`src/dreams.ts`](./src/dreams.ts) | Copy-on-Write Dream 记忆蒸馏、文件级 Diff 预览与修订号校验、原子切库及秒级回滚 |
| [`src/bot-mode.ts`](./src/bot-mode.ts) / [`src/bot-route.ts`](./src/bot-route.ts) / [`src/bot-tool.ts`](./src/bot-tool.ts) / [`src/run.ts`](./src/run.ts) | `QoderBotAdapter` 多模态会话适配器、`ask_qoder_bot` 工具定义、单次 `@bot` 委派执行器与 GitHub/通用 Git 仓库自动挂载 |
| [`src/api-routes.ts`](./src/api-routes.ts) / [`src/live-stream-proxy.ts`](./src/live-stream-proxy.ts) / [`src/live-tracker.ts`](./src/live-tracker.ts) / [`src/command.ts`](./src/command.ts) | `/api/qoder-bots/*` JSON 与二进制文件流桥接、本机 `127.0.0.1` 单次票据 WebSocket VNC 安全代理桥、实时浏览器帧与单次审批状态机、`/qoder-bot` 斜杠命令处理器 |
| [`src/templates.ts`](./src/templates.ts) | 8 个开箱即用的专家 Bot 角色模板、记忆意识规范与 Cloud Chrome 实时截图投递指令 |
| [`src/ui/*`](./src/ui)（含 [`live-screen.jsx`](./src/ui/live-screen.jsx)）→ [`client.js`](./client.js) | 按需懒加载 `@novnc/novnc` 的独立 `Bots` 前端工作台与常驻云电脑实时视口源码（经 `scripts/bundle.mts` 打包为浏览器 IIFE `client.js`） |
| [`tests/*.spec.ts`](./tests) / [`tests/studio-flows.cjs`](./tests/studio-flows.cjs) | 本地模拟网关集成测试、工作台状态与并发锁单测，以及 Playwright 桌面/移动端响应式 + `axe-core` WCAG 2.1 AA 无障碍端到端验收套件 |

### 2. 本地构建与必过质量门禁

提交任何代码或前端改动前，请依次执行并通过以下检查（注意修改 `src/ui/*` 后必须运行 `npm run build` 更新受 Git 跟踪的 `client.js`）：

```bash
# 1. 安装严格锁定的依赖
npm ci

# 2. TypeScript 严格类型检查
npm run typecheck

# 3. 构建 Node ESM 产物（lib/）与前端工作台包（client.js）
npm run build

# 4. 运行全量离线单元与模拟网关集成测试
npm test

# 5. 校验 npm 发布包清单（可选，若本机已安装 dsh 与 Chrome 还可运行 npm run test:web 执行 Playwright + axe 验收）
npm pack --dry-run
```

### 3. 发版流水线（[`.github/workflows/publish.yml`](./.github/workflows/publish.yml)）

升级 `package.json`、`package-lock.json` 与 `README.md` 中的版本号并合入 `main` 后，推送匹配的 `v<version>` Tag（如 `v0.1.7`）或在 GitHub Actions 手动触发 **Publish to npm** 工作流，流水线会自动执行 `npm ci`、`npm run typecheck`、`npm test`、校验 Tag 与 `package.json` 版本一致后发布至 npm（启用 provenance 签名）。

---

## 六、常见故障排查与资源清理速查

### 1. 常见故障排查表

| 现象 / 报错信息 | 根因定位 | 排查与解决步骤 |
| --- | --- | --- |
| **`401 / 403` 或提示「凭证失效 / Token 无效」** | PAT 过期被吊销，或**国际站（`qoder.com`）与中国站（`qoder.com.cn`）令牌跨站混用** | 打开 `Bots` 工作台点击「配置凭证」，选择对应服务站点（粘贴时默认开启双站自动探测）重新粘贴 `pt-…` 令牌连接，无需重启服务 |
| **企业账号无法创建云电脑或提示未开放权限** | 企业组织默认关闭了 Qoder Bot 或限制了云电脑类型 | 联系企业管理员在 **Qoder 企业管理后台 → 组织 → 客户端功能管控** 开启 Qoder Bot；若使用企业可信云电脑，需先接入企业内网 |
| **`400 invalid_request_error: Field 'model' must reference an available model.`** | `cordis.patch.yml` 或 Bot 设置中显式填写了当前账号未启用的 `model` ID | 移除 `cordis.patch.yml` 中的固定 `model` 字段（恢复默认 `Auto` 自动选模），或在工作台「Bot 设置 → 模型」下拉框中改选当前账号已启用的模型 |
| **发送按钮置灰，提示「恢复 Bot 后可发送」或「请先处理审批」** | 当前 Bot 处于**已暂停（`paused`）**状态，或当前会话有未决的 `Needs Approval` 请求 | 已暂停时点击对话顶部横幅或顶栏 **「恢复」**（或执行 `/qoder-bot resume`）；待审批时在对话卡片或「收件箱」批准/拒绝，跨端缺失审批详情时可点「停止」中断本轮 |
| **云电脑面板状态显示「已休眠」** | 共享云电脑空闲超过 `idle_timeout_seconds`（默认 1 小时）自动进入休眠省费状态 | 直接在对话发送新指令即可自动唤醒云电脑并接续原桌面槽位；企业可信云电脑关机时请先按企业控制台提示开机 |
| **挂载私有 Git 仓库委派时报 `REPOSITORY_ACCESS`** | 未配置 `QODER_GIT_TOKEN` 或令牌缺少目标仓库读写权限（非 GitHub 仓库未填 `gitUsername`） | 在 `~/.dsh/.env` 补充最小权限 `QODER_GIT_TOKEN`（GitLab/Gitee 同步在配置中声明 `gitUsername`），不需要挂载仓库时可将 `repository` 设为 `none` |

### 2. 资源清理清单

- **暂停或归档云端资源**：短期停用建议在工作台点击 **「暂停 Bot」**（保留历史、草稿与云电脑数据，停止活跃会话与定时巡检计费）；长期清理可在「Bot 设置 → 重置与归档」中重置主会话或归档 Bot，并在 Qoder 控制台清理闲置的共享云电脑（`env_…`）、定时巡检（`dep_…`）及记忆库（`memstore_…`）。
- **远端结果分支清理**：挂载仓库委派产生过 `qoder-bots/xxxxxxxx` 分支且已合并后，可执行 `git push origin --delete qoder-bots/<branch>` 清理。
- **卸载插件与撤销凭据**：执行 `dsh plugin --profile web remove @qoder-ai/dsh-qoder-bots` 并重启 `dsh`；按需清理 `~/.dsh/.env` 中的 `QODER_PAT` / `QODER_GIT_TOKEN` 及 `cordis.patch.yml` 中的持久化配置段。
