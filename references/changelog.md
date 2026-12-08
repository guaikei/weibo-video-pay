# 变更

## 1.0.0

- 首发微博按次付费技能：热搜、关键词搜索、单条评论。
- X402：`POST /skillpay/invoke` + `GET /skillpay/weibo/task`；单价 0.20 CNY。
- 条数对齐包月套餐：搜索 ≤30、评论 ≤50；热搜无条数参数。
- action：`wb_hot` / `wb_search` / `wb_comment`。
