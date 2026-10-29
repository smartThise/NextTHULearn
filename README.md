<div align="center">

<img src="docs/logo-banner.png" alt="One above THU — One THUer should have OneTHU" width="640">

# OneTHU NextTHULearn

**0.2.1 · 网络学堂，在浏览器里重新整理。**

进入学堂，即是工作台。课程、通知、作业与文件，沿用 OneTHU 的石墨风格。

[下载与安装](https://github.com/smartThise/NextTHULearn/releases/latest) · [功能](#可以做什么) · [开发与构建](docs/BUILDING.md) · [反馈问题](https://github.com/smartThise/NextTHULearn/issues)

[OneTHU 校园应用](https://github.com/smartThise/OneTHU) · [NextTHUxk 选课插件](https://github.com/smartThise/NextTHUxk) · **NextTHULearn 学堂插件**

</div>

NextTHULearn 是面向清华大学网络学堂网页的非官方浏览器扩展。安装后，进入 `learn.tsinghua.edu.cn` 并登录，即自动显示学习工作台，无需启动 OneTHU、CLI 或本机服务。学习数据与交互复用 OneTHU `LearnClient`，视觉直接复用官方 Logo 与 OneGUI SVG。

## 真实界面，模拟数据

以下截图使用虚构课程与账号数据。截图中的单课程读取失败提示用于展示部分失败时的处理方式。

![学习首页：通知、作业、文件三栏与官方计数](docs/assets/overview.png)

<details>
<summary>展开深色外观与窄屏布局</summary>

![深色学习工作台](docs/assets/dark.png)

<img src="docs/assets/mobile.png" alt="窄屏学习工作台，模拟数据" width="320">

</details>

## 安装与使用

| 浏览器 | 下载文件 | 安装方式 |
|---|---|---|
| Firefox 115+ | 发布页中的 `.xpi` | 在 `about:addons` 菜单选择“从文件安装附加组件”，安装 Mozilla 签名包。 |
| Chrome / Edge 110+ | 发布页中的 `.zip` | 解压，在扩展管理页开启开发者模式，选择“加载已解压的扩展程序”。 |

请从 [GitHub Releases](https://github.com/smartThise/NextTHULearn/releases/latest) 下载对应附件；GitHub 自动生成的 Source code 压缩包用于开发，不是签名安装包。

1. 正常访问 [网络学堂](https://learn.tsinghua.edu.cn/)，按学校流程登录。
2. 工作台自动启用，选择学期和课程，或直接查看首页三栏。
3. 作业和讨论内容由你确认后提交；“原版网站”可返回学校界面。

更新时，Firefox 覆盖安装新版 XPI；Chrome / Edge 用新版 ZIP 覆盖原目录，再点“重新加载”。置顶、忽略和外观偏好保留在当前浏览器。

## 可以做什么

| 页面 | 当前能力 |
|---|---|
| 学习首页 | 保留官方未读通知、未提交作业、未读文件计数；并排展示待办、通知、最新文件，课程卡片保留教师、课号与时间地点。 |
| 课程 | 学期切换、搜索、持久化置顶；课程概览和资源入口，作业、通知、文件可跨课程筛选。 |
| 作业 | 状态与数量筛选、忽略/恢复、截止 ICS 导出；正文、教师/答案/提交/批改附件、成绩与批语；富文本与附件提交、更新及移除附件，提交后回读学校状态。 |
| 通知 | 正文和附件、未读/重要/过期筛选，阅读后回读学校状态。 |
| 文件 | 搜索、下载，PDF、图片、文本预览，按文件类型筛选。 |
| 讨论与分组 | 板块、精华、参与筛选与分页，帖子/楼层阅读、回复、带附件发帖，分组成员查看。 |
| 课程服务 | 课程信息、答疑、问卷、邮件、在线课堂、学校收藏和备注保留学校表单，在工作台内嵌打开。 |
| 外观 | OneTHU 双行 Logo、26 枚 OneGUI SVG、明暗外观和窄屏布局；逾期/24 小时内截止为红色，三天内截止为琥珀色，数量使用语义提示色并保留文字说明。 |

**当前边界：** 0.2.1 仍为原型。课程服务中的部分页面由学校原页面运行；直接刷新偶有空白，已提供重试、重新加载和独立窗口入口。雨课堂/OJ 等外部平台聚合属于 OneTHU 本体范围，未包含在本扩展中。真实账号只读验收和模拟写操作的记录见 [验证说明](docs/verification.md)。

## 数据与隐私

- 登录和 Cookie 由学校网站管理，扩展不保存密码或 Cookie，不接入分析或遥测服务。
- 数据请求和提交只访问当前网络学堂同源地址；学校正文与附件不保存到浏览器持久存储。
- 主题、置顶/忽略条目 ID 保存在本站 `localStorage`，置顶/忽略按网页用户标识的哈希分区。
- 不自动提交作业或发表内容；数据读取最多同时发起 4 个请求，单门课失败会明确提示，未知计数保留未知。

## 开发与构建

```sh
git clone https://github.com/smartThise/NextTHULearn.git
cd NextTHULearn
npm ci
npm run build
npm test
npm run pack
```

独立仓库包含构建所需的 OneTHU 源码子集与版本记录；不依赖本地的 OneTHU 工作区。[构建、浏览器回归和 Mozilla 源码审核说明](docs/BUILDING.md)

## OneTHU 项目

| 项目 | 适合什么场景 | 获取 |
|---|---|---|
| [OneTHU](https://github.com/smartThise/OneTHU) | macOS、Windows、Android 校园应用；学习、日程、校园服务与按需接入的外部平台。 | [下载应用](https://github.com/smartThise/OneTHU/releases/latest) |
| [NextTHUxk](https://github.com/smartThise/NextTHUxk) | 在教务选课网页使用课程搜索、课表预览、暂存方案与 AI 排课。 | [安装选课插件](https://github.com/smartThise/NextTHUxk/releases/latest) |
| [NextTHULearn](https://github.com/smartThise/NextTHULearn) | 在网络学堂网页直接使用学习工作台。 | [安装学堂插件](https://github.com/smartThise/NextTHULearn/releases/latest) |

三个项目可以独立使用。OneTHU 应用与浏览器扩展的登录态和本地偏好分别管理。

## 致谢与许可

基于 [OneTHU](https://github.com/smartThise/OneTHU) 的学习客户端、OneGUI 与品牌资产，感谢 learnX、thu-learn-lib 及相关上游贡献者。

自有代码使用 MIT 并附加非商业、禁止攻击清华信息服务等限制；第三方条款分别适用。本项目与清华大学无官方隶属关系。[完整许可](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.txt)
