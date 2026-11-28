# SEO 周复盘 — 2026-11-28

站点：StemSplit.ai（stemextractor.com）/ PortraitLab（headshotsnap.com）
数据：
- GSC：2026-11-11～11-26（当前）
- Semrush：2026-11-27 快照
- 上一基线：2026-11-22 复盘

## 1. GSC 对比（11/22 → 11/28）

| 指标 | A 11/22 | A 11/28 | B 11/22 | B 11/28 |
|---|---:|---:|---:|---:|
| 点击 | 0 | **5** | 0 | **0** |
| 曝光 | 270 | **676** | 49 | **79** |
| CTR | 0% | **0.7%** | 0% | **0%** |
| 平均排名 | 58.1 | **55.4** | 50.0 | **60.0** |
| 查询数 | 101 | **185** | 8 | **17** |

判断：

- **A 有真实进展**：从 0 点击到 5 点击，曝光 270→676，均位改善 2.7；
- **B 没有点击**，曝光 +30，但均位 50→60；这更像查询集扩大后的稀释，不是单纯“掉排名”；
- 两站仍处在“有曝光、拿不到点击”阶段，CTR 是下一层问题。

### A 热门查询

| 查询 | 点击 | 曝光 |
|---|---:|---:|
| stem extractor | 1 | 25 |
| stem extraction | 1 | 2 |
| acapella extractor | 0 | 23 |
| ai vocal remover | 0 | 13 |
| remove vocals from a song | 0 | 13 |
| vocal remover ai | 0 | 12 |
| ai powered stem splitter | 0 | 11 |

### A 热门页面

| 页面 | 点击 | 曝光 |
|---|---:|---:|
| `/` | 3 | 93 |
| `/separate-stems` | 1 | 102 |
| `/free-vocal-eliminator` | 1 | 22 |
| `/remove-vocals-from-song` | 0 | **142** |
| `/ai-vocal-remover` | 0 | **135** |
| `/vocal-remover-online` | 0 | 77 |
| `/acapella-maker` | 0 | 64 |

### B 热门查询/页面

- 查询：`professional headshot ai` 16、`ai professional headshot` 12、`ai professional headshots` 7、`ai generated professional headshot` 5；
- 页面：`/ai-professional-headshot` **65 曝光 / 0 点击**，`/about` 4，`http://headshotsnap.com/doctor-headshots` 4；
- B 的 `/ai-professional-headshot` title 已于 11/22 缩短，但两周内还没看到 CTR 改善。

## 2. 索引

| 站点 | 已收录 | 未收录 | 主要原因 |
|---|---:|---:|---|
| A | **17**（↓1） | **11**（↑5） | 备用规范页×4、404×2、重定向×2、noindex 等 |
| B | **16**（↓1） | **5**（↑1） | 备用规范页×4、重定向×1 |

- 两站人工处置均 **未检测到任何问题**（2026-11-28 复核）；
- A 未收录从 6 增到 11，需要逐条看是新页/别名页还是真实问题；
- B 的 5 个未收录以备用规范页为主，和之前的 4 个同类；`/team-headshots` 已 noindex，不应强行收录。

## 3. Semrush 对比

| 指标 | A 11/22 | A 11/27 | B 11/22 | B 11/27 |
|---|---:|---:|---:|---:|
| Authority Score | 0 | **0** | 2 | **2** |
| 自然流量 | 0 | **0** | 不可用 | 不可用 |
| 自然关键词 | 5 | **22** | 前100无 | **前100无** |
| 引荐域名 | 89 | **119（+30）** | 2.4K | **2.6K** |
| 反向链接 | 119 | **175（+56）** | 2.8K | **2.9K** |
| AI 可见度 | 0 | **0** | 0 | **0** |

### A 当前 22 个关键词（0 点击）

| 关键词 | 排名 | 量 | KD | 页面 |
|---|---:|---:|---:|---|
| how to erase vocals from a song | 56 | 70 | 56 | `/remove-vocals-from-song` |
| how to separate vocals from music | 68 | 90 | 55 | `/remove-vocals-from-song` |
| isolate vocals from song | 58 | 880 | 52 | `/ai-vocal-remover` |
| vocal remover extension | 76 | 210 | 24 | `/vocal-remover-online` |
| get stems from mp3 | 95 | 170 | 55 | `/` |

判断：关键词数从 5→22 是“开始进池”，但全部 52–95 位，所以 Semrush 自然流量仍显示 0；这和 GSC 5 点击不矛盾（GSC 有少量长尾点击，Semrush 流量估算低）。

### A 外链继续异常

A 从 89 引荐域名/119 链接，继续增长到 **119 / 175**；新增仍是：

- `sitewiki.org` 30 条；
- `linkalchemy.xyz` 4 条 nofollow；
- `12235231.xyz`～`12235244.xyz`、`2334122.xyz` 等编号域名，每条 2–3 个 nofollow；
- 首次发现：4–11 天前。

判断：仍是自动目录/PBN 网络，**不确认是负 SEO 还是历史遗留；继续不 disavow**，但需要导出完整域名做只读分类。

B 从 2.4K/2.8K 继续到 **2.6K/2.9K**，仍是同一类垃圾网络；无人工处置。

## 4. 本周结论

- **A**：首次拿到 5 点击，曝光和均位改善；但 `remove-vocals-from-song`（142 曝光）和 `ai-vocal-remover`（135）仍 0 点击，下一步是 CTR/排名，不是再堆新页。
- **B**：0 点击，均位 50→60；`/ai-professional-headshot` 65 曝光仍 0 点击，title 改动需要再观察 2 周。
- **索引**：A 未收录从 6→11，需查清原因；B 5 个以别名页为主。
- **外链**：A 异常增长继续，B 垃圾网络继续；两站均无人工处置，暂不 disavow。
- **新站**（getyardcanvas.com / gethuemirror.com）不在本次周复盘范围；GSC 已验证、sitemap 8 URL、风格页已请求收录，等数据。

## 5. 下步行动（只出方案，未改线上）

### P0

1. **A 未收录 6→11 逐条审计**
   - 导出 11 个 URL，按“备用规范页/404/重定向/noindex/已发现未收录”分类；
   - 只修真实 404/错误 canonical；别名页不强行收录；
   - 验收：11 个 URL 全部有处理结论。

2. **A 外链异常只读审计**
   - 导出 119 个引荐域名 + 锚文本，分类垃圾/PBN/真实；
   - 查 GSC 人工处置；暂不 disavow；
   - 验收：分类表 + 是否 disavow 的建议。

3. **B 5 个未收录确认**
   - 4 个别名页 + 1 个重定向；确认 canonical 目标正确；
   - `/team-headshots` 保持 noindex，不提交收录；
   - 验收：5 个 URL 结论。

### P1

4. **A 两个高曝光页的 CTR 实验（需批准后改）**
   - `/remove-vocals-from-song` 142 曝光 / 0 点击；
   - `/ai-vocal-remover` 135 / 0；
   - 先看两页 GSC 平均排名；若均 >15，优先外链/内容，不先改 title；
   - 若排名 8–15，再改 1–2 个 title/description；
   - 验收：改后 14 天 CTR/点击对比。

5. **B `/ai-professional-headshot` 等 2 周**
   - title 11/22 已改，65 曝光仍 0 点击；
   - 等 12/12 再看，不连续改 title；
   - 验收：14 天 CTR。

6. **新站不要抢跑**
   - 先等 GSC 收录和 2 周数据；不在 A/B 复盘里混入新站改动。

## 6. 本周未改线上

- 没有改标题/描述/URL/页面/设置；
- 以上 P1 的 CTR 改动需你批准后执行。
