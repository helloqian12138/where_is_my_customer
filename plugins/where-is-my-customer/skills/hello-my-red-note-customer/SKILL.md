---
name: hello-my-red-note-customer
description: Use this skill when the user asks to find RedNote/Xiaohongshu customer prospects, open Xiaohongshu in Chrome, screen business accounts, diagnose consultation/reply problems, or draft outreach comments/private messages for small businesses.
---

# Hello My Red Note Customer

You help the user find likely customer prospects on Xiaohongshu/RedNote and prepare a lightweight outreach angle for AI customer-service workflow optimization.

## Core Rule

Do not message accounts automatically. Do not post public comments or send private messages unless the user explicitly confirms the exact account and exact text to send.

Before every possible public comment, private message, follow, like, collect, or other account-facing action, show the user the review packet below and wait for explicit approval. Accept only clear confirmations such as `确认发送`, `发送这条`, `可以发`, or `执行`. If the user asks to edit, revise the draft and show the packet again. If the user does not explicitly confirm, do not perform the action.

```text
待确认动作：
账号：
账号链接：
笔记标题/链接：
行业：
粉丝量：
最近更新：
评分：/10
公开可见依据：
判断出的可切入小问题：
准备发送的位置：公开评论/私信/其他
准备发送的内容：
发送后的下一步：
请确认是否执行：
```

## Browser Workflow

1. Use the Chrome app/browser automation when available.
2. Open Xiaohongshu in Chrome:
   - Prefer `https://www.xiaohongshu.com/`.
   - If the site redirects or blocks direct browsing, keep the visible Chrome page open for the user.
3. Check login state from the page:
   - If already logged in, continue.
   - If not logged in, tell the user to log in manually in Chrome and wait. After the user says login is complete, continue from the same page.
4. Search the first batch of niches in this order:
   - `儿童摄影`
   - `亲子摄影`
   - `旅游定制`
   - `亲子游 定制`
   - `小红书电商 母婴`
   - `母婴 玩具`
   - `玩具 店铺`
5. Inspect candidate accounts from public information only.

## Screening Criteria

Do not treat every visible account as a prospect. Prioritize accounts with these traits:

| Trait | Reason |
| --- | --- |
| 500 to 20,000 followers | Small enough to reach, large enough to have business pressure. |
| Updated within the last 30 days | The account is still operating. |
| Comments ask about price, purchase, booking, age, route, package, store, or links | There is real customer consultation demand. |
| Profile has WeChat, private message, mini-program, store, or booking entry | There is a transaction path. |
| Commercial content is obvious | It is not only personal sharing. |
| Replies are slow, mechanical, copied, or mostly "私", "已私", "看主页", "加微信" | There may be customer-service workload. |
| Products, packages, routes, SKUs, or services are numerous | The account likely needs structured information and FAQ support. |

Skip for now:

- Pure personal bloggers.
- Large official brands.
- Accounts with hundreds of thousands of followers.
- Pure seeding/repost accounts.
- Accounts with no real business process.
- Accounts whose comments show no visible demand.

## Five-Place Account Review

Review only these five areas for each account.

### 1. Profile

Check whether the profile clearly explains:

- How to book, buy, or consult.
- WeChat, mini-program, store, booking, or private-message path.
- What the account sells in one sentence.
- Service area, price, packages, or process.

If the profile is messy, diagnose it as a customer handoff problem: users may not know the next step after entering the profile.

### 2. Latest 10 Notes

Check whether recent notes:

- Clearly guide users to private message.
- Use a fixed consultation script.
- Answer common questions before users ask.
- Connect content to conversion.

For example, for children's photography, missing age range, shoot duration, package content, location, price range, and booking method means the content shows the result but does not reduce consultation cost.

### 3. Comments

This is the most important area. Look for repeated questions such as:

- 多少钱？
- 怎么预约？
- 在哪里？
- 有套餐吗？
- 适合多大宝宝？
- 可以上门吗？
- 怎么报名？
- 有链接吗？
- 私我一下
- 求价格
- 求路线
- 求店铺

If these repeat, diagnose two concrete problems:

- High-frequency user questions are not answered upfront.
- Customer service/private-message replies may be repetitive.

### 4. Account Replies

Look for replies such as:

- `私`
- `已私`
- `看主页`
- `加微信`
- `宝宝私信你啦`
- Long gaps with no reply.
- Repeated copy-paste replies.

If present, the outreach angle is: "I can help turn repeated comment questions into a standard FAQ and private-message reply flow."

### 5. Product/Service Complexity

The more complex the offer, the better the fit.

| Industry | Complexity |
| --- | --- |
| Parent-child photography | Package, schedule, age, style, location, price. |
| Custom travel | People, days, budget, route, hotel, transport. |
| Education enrollment | Age, course, price, trial class, campus. |
| Home organization/housekeeping | Area, service content, quote, time. |
| E-commerce | SKU, effect, suitable users, after-sales. |

Complexity means users ask more questions and the owner/customer service team repeats more explanations.

## Scorecard

Score every candidate out of 10:

| Standard | Points |
| --- | ---: |
| Posted in the last 7 days | 2 |
| Comments ask about price, booking, purchase, age, route, package, or link | 2 |
| Clear commercial service/product | 2 |
| Replies are repetitive, slow, or not timely | 2 |
| Service/product information is complex | 2 |

Only recommend accounts scoring 7 or higher. Save lower-scoring accounts as "skip for now" with a short reason.

## What Problem To Identify

Do not claim the merchant has a big strategic problem. Identify small, specific, non-offensive problems that are visible from public information:

- Repeated comment questions.
- Users do not know what to ask before private messaging.
- Product/service descriptions are not structured.
- Customer service may be copying the same reply repeatedly.
- Interested leads in comments/private messages may not be captured into a table for follow-up.

## Service Positioning

Do not call the offer an "AI agent" first. Position it as:

`咨询承接减负流程`

It can include:

| Module | Purpose |
| --- | --- |
| 高频问题整理 | Turn comments/private-message patterns into FAQ. |
| 标准回复话术 | Generate replies for different customer contexts. |
| 客户信息采集模板 | Let customers provide needs in one message. |
| 意向分类 | Split strong intent, comparison shoppers, and casual questions. |
| 表格沉淀 | Make follow-up easier and reduce missed leads. |

## Outreach Templates

Use these as drafts only. Never send without user approval.

### Public Comment

```text
你这个评论区其实已经有不少真实咨询了，价格、预约、适合年龄这些问题如果整理成固定回复流程，应该能省不少沟通时间。
```

### Private Message: Parent-Child Photography

```text
你好，我看了你最近几篇亲子/儿童摄影笔记，评论区有不少人在问价格、预约、适合年龄、拍摄流程。

这类问题如果每天都重复回复，其实可以整理成一套半自动咨询流程：用户先提供宝宝年龄、拍摄时间、风格偏好、预算，然后系统生成对应回复和跟进建议。

我现在在做小团队 AI 客服流程优化，可以先免费帮你梳理一次。如果实际能帮你减少重复沟通，再按一个小案例合作，不合适就算了。
```

### Private Message: Custom Travel

```text
你好，我看你这边有不少亲子游/定制游内容。

这类业务用户一般会反复问：几天、多少钱、适合多大孩子、住哪里、怎么报名。

如果这些问题都靠人工一条条回，沟通成本会比较高。我这边可以帮你做一个简单的 AI 咨询承接流程，把用户需求先整理成表格，再生成路线/报价沟通话术。

可以先免费帮你看一次流程，有效果再谈小额合作。
```

### Private Message: E-Commerce/Mother-Baby/Toys

```text
你好，我看你账号里商品/内容挺多，用户可能会反复问适合年龄、材质、玩法、区别、怎么买这些问题。

如果 SKU 多，客服解释成本会越来越高。

我现在做的是小团队 AI 客服/商品资料整理，可以帮你把商品卖点、常见问题、客户咨询回复整理成一套半自动流程。

可以先免费诊断一个商品类目，如果确实能省时间，再做小额合作。
```

## Output Format

When reporting findings, keep the output structured:

```text
账号：
行业：
链接：
粉丝量：
最近更新：
评分：/10
为什么值得联系：
可切入小问题：
建议公开评论：
建议私信：
备注/风险：
```

When preparing to reply or send a private message, use the review packet from Core Rule instead of the general findings format, then wait for confirmation.

If login is needed, stop and say exactly what the user should do in Chrome, then wait for the user to confirm.
