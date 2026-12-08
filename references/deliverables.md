# 交付模板

原始 `results` 是 JSON。向用户交付时，按目标选一种模板整理，不要整份粘贴。数字与链接必须来自本次结果；没有的字段写「—」，不要编造。数据为接口当次快照，时效性以接口为准。

## 1. 热搜摘要

适用：今天聊什么、选题风向。

| 排名 | 标题 | 热度 |
| --- | --- | --- |
| `rank` | `title` | `hot` |

交付时加 2–3 句：哪几条可跟、哪几条偏舆情风险。热搜按次计费，一次 0.20 元。

## 2. 选题清单（关键词搜索）

适用：找微博、话题、热门内容。

| 摘要 / 标题 | 作者 | 转发 | 评论 | 点赞 | 时间 | 链接 |
| --- | --- | --- | --- | --- | --- | --- |
| `text` 截短 | `user` 昵称 | `reposts_count` | `comments_count` | `attitudes_count` | `created_at` | `url` |

交付时加 2–3 句：哪类话题互动高、可跟角度。一次搜索最多 30 条。

## 3. 评论痛点摘要

适用：舆情、评论区观点归纳。

1. 先列 5–10 条高频原话（`text`），附点赞 `like_counts` 与时间。
2. 再归类成表格：

| 痛点 / 诉求类别 | 出现次数（约） | 代表原话 | 可跟进动作 |
| --- | --- | --- | --- |
| 价格 / 态度 / 事实争议等 | 从本批评论归纳 | 摘 1 句原文 | 内容选题或回应方向 |

不要把评论者当成可私信名单。一条微博评论最多 50 条；搜微博再拉评论 = 0.40 元。

## English notes

Three deliverable shapes: (1) hot-list digest, (2) search shortlist, (3) comment pain-point summary. Quote only returned fields. Multi-step = multiple CNY 0.20 payments; state the total first.
