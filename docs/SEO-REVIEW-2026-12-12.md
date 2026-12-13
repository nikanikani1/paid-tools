# SEO 周复盘 — 2026-12-12（补跑 12/13）

状态：**PARTIAL — GSC 可用；Semrush 登录过期，当前数据不可用**

数据：
- GSC A/B：2026-12-05～12-11（7 天），2026-11-11～12-11（28 天）
- Semrush：**会话过期，停在登录页，未取到当前数据**
- 上轮基线：2026-11-28（GSC 11/11–11/26；Semrush 11/27）

## 1. GSC 本周实测

| 指标 | A 7天 | A 28天 | B 7天 | B 28天 |
|---|---:|---:|---:|---:|
| 点击 | **3** | **14** | **0** | **0** |
| 曝光 | **503** | **1,660** | **24** | **133** |
| CTR | **0.6%** | **0.8%** | **0%** | **0%** |
| 平均排名 | **54.4** | **54.3** | **81.3** | **68.0** |
| 查询数 | 134 | — | 7 | — |

说明：上轮 11/28 是 16 天窗口（11/11–11/26），本周 7 天/28 天窗口不同，不做严格同窗口对比；方向判断如下。

- **A 继续改善**：7 天 3 点击，28 天 14 点击；相比 11/28 的 5 点击/16 天，点击速度明显提高；
- **B 仍 0 点击**，7 天曝光 24、均位 81.3，28 天均位 68；比上轮 60 更差，且流量集中在 doctor 页，不在首页。

### A 7 天页面

| 页面 | 点击 | 曝光 |
|---|---:|---:|
| `/ai-vocal-remover` | 1 | 94 |
| `/` | 1 | 47 |
| `/karaoke-maker` | 1 | 13 |
| `/vocal-remover-online` | 0 | 94 |
| `/separate-stems` | 0 | 78 |
| `/remove-vocals-from-song` | 0 | 75 |
| `/free-vocal-eliminator` | 0 | 62 |
| `/acapella-maker` | 0 | 32 |

### A 7 天查询

| 查询 | 点击 | 曝光 |
|---|---:|---:|
| stems extractor | 1 | 4 |
| acapella extractor | 0 | 10 |
| ai vocal remover | 0 | 9 |
| stemsplit | 0 | 8 |
| vocal remover ai | 0 | 8 |
| stem extractor | 0 | 7 |
| ai vocal isolator | 0 | 6 |
| stem separator | 0 | 6 |

### B 7 天页面/查询

页面：

- `/doctor-headshots`：0 点击 / **17 曝光**
- `/ai-professional-headshot`：0 点击 / 3 曝光
- `/contact`：2 曝光
- `/about`：1 曝光
- `/`：1 曝光

查询：

- `doctor headshots` 8 曝光
- `professional headshot ai` 3
- `headshot doctor` 2
- `medical staff headshots` 2
- `portrait dr` 1

判断：B 的搜索需求正在向 **doctor headshots** 偏移；`/doctor-headshots` 现在是 B 的曝光页，但 0 点击。title 已于 11/22 改过的是 `/ai-professional-headshot`，这个 doctor 页并未改过。

## 2. 索引（GSC 当前）

| 站点 | 已收录 | 未收录 | 原因 |
|---|---:|---:|---|
| A | **17** | **11** | 备用规范页×5、404×2、重定向×2、noindex×1、重复页×1 |
| B | **16** | **7** | 备用规范页×5、重定向×2 |

- A 已收录/未收录与 11/28 持平（17/11），原因从 4 类变 5 类；新增了 noindex×1、重复页×1；
- B 未收录从 5→7，仍以备用规范页为主，另有 2 个重定向；
- 两站人工处置均 **未检测到任何问题**；
- `/team-headshots` 继续 noindex，不强行收录。

## 3. Semrush（当前不可用）

- `sem.3ue.co` 当前停在登录页：**“Token 无效或过期，请重新登录”**；
- 本轮未取到 A/B 的 AS、自然流量、关键词、排名、引荐域名、反向链接、站点健康；
- 没有用 11/27 的快照冒充 12/12 数据。

最后一次 Semrush 基线（11/27）：

| 指标 | A | B |
|---|---:|---:|
| Authority Score | 0 | 2 |
| 引荐域名 | 119 | 2.6K |
| 反向链接 | 175 | 2.9K |
| 自然关键词 | 22 | 前100无 |

## 4. 本周结论

1. **A 是唯一有正向信号的站**：7 天 3 点击，28 天 14 点击；增长来自 `/ai-vocal-remover`、首页、`/karaoke-maker`，不是单页偶然。
2. **A 的问题仍是“高曝光 0 点击”**：`/vocal-remover-online` 94、`/separate-stems` 78、`/remove-vocals-from-song` 75、`/free-vocal-eliminator` 62 都是 0 点击；先看均位，若仍 50+，不要先改 title。
3. **B 的重心变了**：7 天曝光最大的是 `/doctor-headshots`（17），不是 `/ai-professional-headshot`（3）；B 应优先处理 doctor 页，而不是继续盯已改过 title 的 AI 页。
4. **索引没有恶化到危险级别**：A 17/11、B 16/7；A 多了一个 noindex 和重复页，需审计；B 多 2 个未收录。
5. **Semrush 不可用**：外链/关键词/竞争趋势这周没有新数据，不能判断 A 的 119 引荐域名是否继续增长。

## 5. 下周行动（只出方案，未改线上）

### P0

1. **Semrush 重新登录**
   - 登录 `sem.3ue.co`，补拉 A/B 当前 AS/关键词/引荐域名/反向链接；
   - 若仍不可用，标记不可用，不猜；
   - 验收：A/B 两组数据齐全。

2. **A 11 个未收录逐条审计**
   - 重点：新增的 noindex×1、重复页×1、备用规范页×5；
   - 只修真实错误；别名页不强行收录；
   - 验收：11 个 URL 全部有结论。

3. **B 7 个未收录确认**
   - 备用规范页×5、重定向×2；
   - 确认 canonical 目标；
   - 验收：7 个 URL 结论。

4. **B `/doctor-headshots` 页面诊断**
   - 证据：7 天 17 曝光 / 0 点击，`doctor headshots` 8 曝光；
   - 先查该页 GSC 平均排名和当前 title/H1/FAQ；
   - 若均位 8–20，才考虑 title/内容小改；否则优先内链/外链；
   - 验收：先出诊断，不直接改。

### P1

5. **A 高曝光 0 点击页**
   - `/vocal-remover-online` 94、`/separate-stems` 78、`/remove-vocals-from-song` 75、`/free-vocal-eliminator` 62；
   - 先查这 4 页均位；只对 8–20 位的页做 1 个 title/description 实验；
   - 需批准后改；
   - 验收：14 天 CTR。

6. **A 外链审计**
   - Semrush 恢复后导出 119 引荐域名；
   - 分类垃圾/PBN/真实，暂不 disavow；
   - 验收：分类表。

7. **B 继续观察 `/ai-professional-headshot`**
   - 11/22 已改 title，7 天仅 3 曝光；
   - 不连续改，等 doctor 页诊断后再定。

## 6. 本周线上改动

**0。** Semrush 恢复前不补外链/竞争结论；所有 title/内容改动等批准。
