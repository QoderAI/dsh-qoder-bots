# dsh-qoder-bots

`dsh-qoder-bots` 是一个 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（dsh）插件，基于 Qoder Cloud Agents 为用户提供拥有**专属持久化云电脑、长期记忆、实时浏览器人工接管与 7×24 定时巡检**的常驻 Bot 空间。它提供四个入口，且**不占用普通工作区会话列表、不在常规聊天输入框注入开关**：

| 入口 | 用法 | 适合 |
|---|---|---|
| 独立一级应用 `Bots` | 左侧主导航栏（位于「自动化任务」下方）点击 `Bots` | 在对话旁打开云电脑，查看交付截图、外部接管浏览器、审批操作、管理长期记忆和定时任务 |
| 按名委派工具 `ask_qoder_bot` | 普通会话里由 DeepSeek 调用 | 在本地对话中直接点名某个云端专家 Bot 或 Team（如 `web-operator`、`code-reviewer`），挂载其专属云电脑与记忆库异步跑完后回传结论 |
| 子代理工具 `subagent_qoder_bots` | 普通会话里以 `@<bot名或模板>` 前缀调用 | 并行把多个专项任务分发给不同人设的云端 Bot 协同执行 |
| 斜杠命令 `/qoder-bot` | 在对话框或 CLI 输入 | 查看和切换云电脑环境、Bot / Team、读写记忆库、执行 Dream 记忆整理或管控定时巡检 |

插件底层对接 Qoder Cloud 持久化共享云电脑（`runtime_mode: "shared"`，空闲自动休眠、14 天状态保留），并为每个 Bot 自动隔离独立的虚拟桌面槽位（`slot_id`）与持久记忆库（`MemoryStore`）。

![并排查看 Bot 回复和交付文件](docs/images/1-bots-workspace-cloud-computer.png)

启用敏感操作审批（`Needs Approval`）后，可在对话和收件箱核对请求。云电脑面板显示已交付的静态截图。点击「外部接管」会在新标签页打开远程浏览器，当前任务仍会执行。

![审批操作和外部接管入口](docs/images/2-needs-approval-and-takeover.png)

工作台截图使用演示数据。

## 前置条件

- Node.js 22 或更高版本，以及 npm。
- DeepSeek Harness 0.2.x 或 0.3.x（`dsh --version` 可查看），或内置对应版本的 Mac / Windows 客户端。
- Qoder 个人访问令牌（PAT）：国际站在 [qoder.com/account/integrations](https://qoder.com/account/integrations)、中国站在 [qoder.com.cn/account/integrations](https://qoder.com.cn/account/integrations) 创建，形如 `pt-…`（可在工作台界面内一键跳转生成并粘贴即连，免重启）。
- 可选：代码仓库令牌。通过 `ask_qoder_bot` / `subagent_qoder_bots` 或定时巡检挂载私有仓库，或要让云端 `git push` 时才需要：
  - GitHub：fine-grained PAT 授予 Contents 读写，或 classic PAT 授予 `repo`。
  - GitLab.com、Gitee 等通用 Git：该平台的个人访问令牌（GitLab 需要 `read_repository` 和 `write_repository`），并在插件配置里写上用户名 `gitUsername`。

## 安装与配置

1. 克隆仓库并构建安装包（`npm pack` 会先执行构建）：

   ```bash
   git clone https://github.com/QoderAI/dsh-qoder-bots.git
   cd dsh-qoder-bots
   npm ci
   npm pack
   ```

   得到 `qoder-ai-dsh-qoder-bots-0.1.5.tgz`。把它放到一个固定目录（例如 `~/dsh-plugins/`），profile 里记录的是这个路径。

2. 安装到 dsh 的 web profile（其他 profile 换成对应名字），路径必须是绝对路径：

   ```bash
   dsh plugin --profile web add ~/dsh-plugins/qoder-ai-dsh-qoder-bots-0.1.5.tgz
   ```

   Mac / Windows 客户端：在侧边栏「插件」→ 安装插件，填 tgz 的绝对路径。

   安装时 dsh 会用 pnpm 从 npm 源拉取插件的运行时依赖 [Qoder Cloud Agents TypeScript SDK](https://github.com/QoderAI/qoder-cloud-agents-sdk-ts)，需要能访问 npm 源或其镜像。

3. 配置 Qoder 访问凭证（任选一种）：

   - **界面内一键配置（推荐，免重启）**：打开 Bots 工作台，点击「前往 Qoder 生成令牌」直接打开 Qoder 控制台创建并复制 `pt-…` 令牌，切回工作台点「粘贴剪贴板并连接」（或直接按 `⌘V / Ctrl+V`）即可自动校验并持久化到 DSH 凭证库。
   - **自动复用本机 Qoder CLI / SDK 环境变量**：若本机或 `~/.dsh/.env` 已配置 `QODER_PAT`、`QODER_PERSONAL_ACCESS_TOKEN` 或 `QODER_ACCESS_TOKEN`（及可选的 `QODER_BASE_URL`），插件会自动识别直连：

     ```bash
     echo 'QODER_PAT=pt-<your-qoder-pat>' >> ~/.dsh/.env
     echo 'QODER_GIT_TOKEN=<your-git-token>' >> ~/.dsh/.env   # 不挂载私有仓库或不推送代码可不配
     chmod 600 ~/.dsh/.env
     ```

4. 通用 Git（GitHub 或纯云电脑桌面场景跳过）：打开 `~/.dsh/profiles/web/cordis.patch.yml`，加上用户名。文件里已有 `id: qoder-bots` 时只在它的 `config` 下补字段；文件只有一行 `[]` 时先删掉它：

   ```yaml
   - id: qoder-bots
     name: '@qoder-ai/dsh-qoder-bots'
     config:
       gitUsername: your-git-user
   ```

5. 其他可选配置也写在同一段 `config` 下（patch 会整体替换 `config`，已有字段要一起保留）：

   ```yaml
   - id: qoder-bots
     name: '@qoder-ai/dsh-qoder-bots'
     config:
       baseURL: https://api.qoder.com/api/v1/cloud
       environmentId: env_xxx        # 不填：优先选用持久化云电脑（runtime_mode=shared）或自动创建
       botId: agent_xxx              # 不填：自动选择或新建默认 Bot
       defaultTemplate: general-coder
       model: ultimate               # 不填：自动从账号 /models 选取可用模型（优先 ultimate / auto）

       autoMemory: true              # 自动为每个托管 Bot 创建并挂载持久 MemoryStore
       repository: auto              # auto | none（委派/巡检时是否自动挂载当前 git origin）
       branchPrefix: qoder-bots/
       archiveOnFinish: false        # true：单次子代理委派结束后归档临时云端 session
       timeoutMs: 7200000            # 单次委派上限，超时会取消云端回合
   ```

   全部字段见 [src/index.ts](src/index.ts) 中的 `Config`。

6. 重启 dsh：在 `dsh web` 的终端按 `Ctrl+C` 停掉再运行 `dsh web`；客户端用户完全退出（⌘Q）后重新打开。dsh 只在启动时读取插件和令牌。

## 运行

### 独立 `Bots` 云电脑工作台

| # | 步骤 | 输入 | 动作 | 产出 | 通过判据 |
|---|---|---|---|---|---|
| 1 | 打开 | dsh Web 或客户端 | 点击左侧主导航的 **Bots** | 独立工作台 | 保留普通工作区的会话列表 |
| 2 | 选择环境 | 名称或 ID | 在 Bot 列表底部选择默认云电脑，或点击「开通云电脑」创建共享环境（`runtime_mode: "shared"`） | 新任务默认环境 | 原会话继续使用原环境 |
| 3 | 创建 | 模板和名称 | 点击「新建 Bot」，检查审批模式、Cloud Chrome、技能和凭证库。点击「组队」可创建 `Router + Multi-Worker` 协作组 | 新 Bot 或协作组 | 新成员出现在列表中 |
| 4 | 执行 | 指令和附件 | 在「对话」按 Enter 发送，Shift + Enter 换行。可试用「打开 https://example.org 检查首屏加载状态并截图同步到右侧云电脑桌面」 | 云端会话和回复 | 点击右上角「云电脑」可同步查看交付文件和事件，切换页面后任务继续执行 |
| 5 | 复查 | 已完成的任务 | 按 ⌘ K 或 Ctrl K 搜索 Bot、最近任务、页面或当前对话内容。消息匹配显示最近 20 条。按上下键选择，回车打开 | 对话历史 | 可接续追问，切回原 Bot 能找到原任务 |

内置模板包括 `web-operator`、`general-coder`、`code-reviewer`、`deep-researcher`、`data-analyst`、`field-monitor`、`incident-commander`、`structured-extractor`。

| 场景 | 操作 | 预期结果 |
|---|---|---|
| 管理任务 | 「任务」中搜索、固定、按状态筛选或按用量排序 | 最近 100 个任务内查找。固定、草稿、处理标记和提醒仅在当前标签页保留。用量提醒不会自动停止任务 |
| 打开云电脑 | 在「对话」页点「云电脑」，也可直接点消息中的「预览」 | 宽屏在右侧打开，可放大或恢复并排。点「收起云电脑」回到对话。窄屏直接打开，点「返回对话」退出 |
| 添加内容 | 点「附件」选文件，或直接拖放、粘贴。输入 `@` 可搜索 Bot、任务文件和最近 5 条消息 | 用方向键选择，回车插入，Esc 取消。选择引用时不会发送消息 |
| 查看文件 | 点击消息中的「预览」或「云电脑 → 产物」 | 上传最多 10 个文件，合计 10 MB。文本类预览上限 1 MB，正文最多 32,000 字符，CSV/TSV 最多 100 行数据和 32 列，原文件可下载 |
| 编辑记忆 | 「记忆」中查看 Markdown 预览、差异或历史版本。编辑时按 ⌘ S 或 Ctrl S 保存 | 冲突时先核对差异。「整理记忆」可预览 Dream 结果并按文件应用，支持 Copy-on-Write 快照回滚 |
| 创建计划 | 「定时任务」选择手动或五段 POSIX Cron，核对时区及最近三次预计时间 | 提交后由云端 `Deployments` 调度，以云端实际时间为准 |
| 处理报告 | 「收件箱」查看异常和未读报告，选择「接续对话」 | 打开该次运行对应的 Bot 与会话 |

![记忆编辑、版本和差异预览](docs/images/3-memory-and-dream.png)

![计划和执行时间预览](docs/images/4-cloud-routines-and-team.png)

![收件箱与运行记录](docs/images/5-proactive-inbox-runs.png)

![按任务切换、固定和筛选](docs/images/5-workspace-tasks.png)

### 按名委派与子代理工具

在普通本地会话里，可以直接让 DeepSeek 点名调用云端专家 Bot（若对应模板 Bot 尚未创建会自动开通并挂载记忆库）：

```text
用 ask_qoder_bot 让 web-operator 打开 https://example.org 巡检首屏状态并汇报结论。
```

或使用子代理工具并行分发给多个不同专长的云端 Bot：

```text
用 subagent_qoder_bots 并行执行：
1. @code-reviewer 审查最近一次提交的并发与权限边界
2. @deep-researcher 汇总依赖库最新安全公告
```

### 斜杠命令

| 命令 | 作用 |
|---|---|
| `/qoder-bot` | 查看当前激活的 Bot / Team、活跃定时巡检数与云电脑环境 |
| `/qoder-bot templates` | 列出内置专家 Bot 模板 |
| `/qoder-bot create <template> [name]` | 创建新 Bot 及其专属云端 `MemoryStore` |
| `/qoder-bot team create <name> <m1,m2,...>` | 组建 `Coordinator + Advisor` 多 Bot 协同团队 |
| `/qoder-bot list` | 列出所有 Bot / Team 及绑定的记忆库与回滚快照 |
| `/qoder-bot use <id或名称>` | 切换当前默认 Bot 或 Team 并保存 |
| `/qoder-bot memory [bot] [path]` | 浏览 Bot 记忆库文件列表或读取指定记忆内容 |
| `/qoder-bot memory write <path> "<markdown>"` | 新建或更新当前 Bot 记忆库中的 Markdown 条目 |
| `/qoder-bot memory delete <path或mem_id>` | 删除当前 Bot 记忆库中的指定条目 |
| `/qoder-bot dream [start\|apply\|rollback] [bot]` | 启动 Copy-on-Write Dream 记忆整理、应用新库或秒级回滚上一快照 |
| `/qoder-bot routine [list\|create\|pause\|unpause\|run\|archive]` | 查看、创建或管控 7×24 云端 Cron 定时巡检（`Deployments`） |
| `/qoder-bot runs [drun_...或routine]` | 查看离线巡检运行记录与完整交付报告 |
| `/qoder-bot env [<id或名称>]` | 查看或切换云电脑 / 云端环境 |
| `/qoder-bot reset` | 清除已保存的默认环境与 Bot 选择 |

## 验证结果

单元测试不访问外部网络：它在本机起一个模拟 Qoder Cloud 网关，覆盖持久化云电脑（`runtime_mode: "shared"`）开通与 `slot_id` 虚拟桌面槽位绑定、独立 `Bots` 工作台后台流式执行、`Needs Approval` 人类审批门禁、交付截图的文件代理、持久记忆读写、Copy-on-Write Dream 蒸馏与回滚、Multi-Bot Team 编排、7×24 Cron 定时巡检及 `@bot` 子代理委派。

```bash
npm ci
npm test
```

运行 `npm run test:web` 可检查已安装到 Web profile 的插件，需要本机可调用 `dsh` 和 Google Chrome。测试启动临时 dsh Web，在打开工作台前拦截 Bots API 的所有读写请求，使用模拟数据检查页面交互。工作台截图保存在终端提示的临时目录中。

以下检查会实际调用云服务并消耗 Qoder 额度。
- [ ] 左侧主导航保留独立的 `Bots` 入口，不改变普通工作区会话列表和输入框。
- [ ] 向 `web-operator` 发送网页巡检任务，检查「云电脑」中的静态截图、原名下载和「外部接管」入口。旧版的 `Qoder Cloud Desktop (ready) · slot bot_…` 已由环境名和任务状态取代。
- [ ] 开启审批后，查看 `Bash`、`Write`、`Edit` 的 `Needs Approval` 请求，核实同一次操作只能被处理一次。
- [ ] 在「记忆」和「定时任务」检查 Markdown 保存、Dream 快照、巡检和报告。

## 清理资源

- 持久化云电脑与云端 session：可在「Bot 设置 → 重置与归档」中选择「重置主任务」或「归档 Bot」，也可在 Qoder 控制台归档或删除不再使用的共享云电脑环境（`env_…`）、定时巡检（`dep_…`）及记忆库（`memstore_…`）。
- 结果分支：挂载仓库推送过新分支时，不需要可删除远端分支，例如 `git push origin --delete qoder-bots/xxxxxxxx`。
- 插件：`dsh plugin --profile web remove @qoder-ai/dsh-qoder-bots`，然后重启 dsh。`cordis.patch.yml` 里保存的 `environmentId`、`botId`、`gitUsername` 不会随卸载删除，不需要时手动删掉那一段。
- 令牌：从 `~/.dsh/.env` 删除 `QODER_PAT`、`QODER_GIT_TOKEN`，并在 Qoder 与 Git 平台吊销不再使用的令牌。
- 本地构建产物：删除仓库根目录下的 `node_modules/`、`lib/` 和生成的 `.tgz`。

## 成本与安全

- 持久化云电脑（`runtime_mode: "shared"`，默认空闲 1 小时自动休眠、最长保留 14 天）以及每次 Bot 对话、Dream 记忆整理和 7×24 定时巡检都会按实际用量消耗 Qoder Credits；不用时请及时暂停定时巡检或归档闲置云电脑环境。
- `QODER_PAT` 可以代表你调用 Qoder Cloud Agents API；`QODER_GIT_TOKEN` 仅在挂载仓库时随 session 发送到 Qoder Cloud。请使用最小权限、可随时吊销的令牌，只把令牌放在 `~/.dsh/.env`（`chmod 600`）或环境变量里；前端截图与产物下载通过本机鉴权路由 `/api/qoder-bots/file` 代理，不会向浏览器暴露 `QODER_PAT`。
- 开启 `gated` 审批门禁后，云电脑内的 `Bash`、`Write`、`Edit` 操作必须经人工批准才会执行；遇到目标站点的登录、2FA 或验证码时，可点击「外部接管」自行完成验证。打开接管页面不会自动暂停任务。
- 独立 `Bots` 工作台只把你在该面板输入的指令发送给 Qoder Cloud，不会读取或发送 dsh 普通会话的系统提示词与聊天记录。
- 插件以 dsh 宿主进程的权限运行，请只从可信来源安装。

## 开发

```bash
npm ci
npm run typecheck   # TypeScript 类型检查
npm test            # node --test，使用本机模拟网关，不访问外部网络
npm run build       # 产出 lib/
npm pack            # 打包 tgz（会先执行 build）
```

代码结构：

| 文件 | 作用 |
|---|---|
| `src/index.ts` | 插件入口：配置、HTTP API 与文件流路由挂载、`ask_qoder_bot` 工具、子代理提供方与斜杠命令注册 |
| `src/bot-workspace.ts` / `src/api-routes.ts` | 独立 `Bots` 工作台后台流式执行引擎与 `/api/qoder-bots/*` 宿主接口桥接 |
| `src/bot-manager.ts` / `src/templates.ts` | Bot 与 Multi-Bot Team 生命周期、持久化共享云电脑（`runtime_mode: "shared"` + `slot_id`）与记忆库绑定、内置模板 |
| `src/dreams.ts` / `src/routines.ts` | Copy-on-Write Dream 记忆整理回滚、7×24 云端 Cron 巡检（`Deployments`）与离线运行收件箱 |
| `src/live-tracker.ts` | 云电脑浏览器截图、交付产物与 `Needs Approval` 人类审批门禁状态跟踪 |
| `src/bot-tool.ts` / `src/run.ts` | 普通会话里的 `ask_qoder_bot` 工具与 `@bot` 子代理单次委派执行 |
| `src/command.ts` | `/qoder-bot` 斜杠命令解析与交互 |
| `src/client.ts` | 基于 [Qoder Cloud Agents TypeScript SDK](https://github.com/QoderAI/qoder-cloud-agents-sdk-ts) 的 `ManagedClient` 封装（含共享云电脑与桌面槽位扩展） |
| `src/git.ts` / `src/github.ts` | 识别本地仓库、GitHub 权限预检 |
| `src/ui/studio.jsx` / `src/ui/navigation.jsx` | 注册工作台页面、快捷查找和导航。`npm run build` 生成 `client.js` |
| `src/ui/file-types.js` / `src/ui/preview.jsx` | 文件类型与预览组件 |
| `src/schedule.ts` | 前后端共用的 Cron 校验和下次执行时间计算 |
| `cordis.patch.yml` | 插件安装时写入 profile 的 bundle 配置 |

### 扩展工作台

| 场景 | 推荐做法（DO） | 避免（DON'T） |
|---|---|---|
| 新增页面 | 在 `src/ui/` 导出接收宿主 React 和共享控件的工厂函数，在 `studio.jsx` 的 `createPanelRegistry` 中注册，导航和快捷查找同步生效 | 直接修改生成的 `client.js`，或重复打包 React |
| 扩展已有预览 | 在 `file-types.js` 登记扩展名，全新格式还需在 `preview.jsx` 添加渲染分支 | 将文件内容当成 HTML 执行。未知格式应保留下载入口 |
| 加载 Bot 数据 | 使用 `usePolling` 并将 Bot、会话或文件 ID 纳入读取键，在 `tests/studio.spec.ts` 和 `tests/studio-flows.cjs` 中覆盖切换路径 | 把上一个 Bot 的迟到结果展示给当前会话 |

注册项示例（需先导入对应的页面工厂）。

```jsx
{ id: 'history', label: '历史', icon: 'History', render: historyPanel(React, ui) }
```

## 许可证

[MIT](LICENSE)
