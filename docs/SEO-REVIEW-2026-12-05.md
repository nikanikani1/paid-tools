# SEO 周复盘 — 2026-12-05（数据不可用）

状态：**BLOCKED — GSC / Semrush 均无法连接**

## 1. 尝试记录

时间：2026-12-06 23:22–23:30 CST

| 检查 | 结果 |
|---|---|
| GSC A `search.google.com` | `net::ERR_CONNECTION_TIMED_OUT` |
| GSC B `search.google.com` | `net::ERR_CONNECTION_TIMED_OUT` |
| Semrush `sem.3ue.co` | 连接超时 |
| 普通网络 `baidu.com` | HTTP 200 |
| 普通网络 `cloudflare.com` | HTTP 200 |
| 常见本地代理端口 7897/7890/10809/1080/8888/7891 | 全部不可用 |

判断：不是站点/GSC 账号问题，是本机到 Google/Semrush 的链路被阻断；VPN 未运行。

## 2. 本次没有拿到的数据

- GSC A/B：点击、曝光、CTR、平均排名、查询数、页面表现、索引数、未收录原因、人工处置；
- Semrush A/B：AS、自然流量、关键词、排名、引荐域名、反向链接、站点健康。

**没有用上周数据冒充本周数据。**

## 3. 最后可用基线（2026-11-28 复盘）

| 指标 | A | B |
|---|---:|---:|
| 点击 | 5 | 0 |
| 曝光 | 676 | 79 |
| CTR | 0.7% | 0% |
| 平均排名 | 55.4 | 60.0 |
| 查询数 | 185 | 17 |
| 已收录 | 17 | 16 |
| 未收录 | 11 | 5 |
| Semrush AS | 0 | 2 |
| 引荐域名 | 119 | 2.6K |
| 反向链接 | 175 | 2.9K |

上一轮待办仍然有效：

1. A 未收录 11 个 URL 逐条审计；
2. A 119 个引荐域名只读审计，暂不 disavow；
3. B 5 个未收录确认；
4. A `/remove-vocals-from-song`、`/ai-vocal-remover` 的 CTR 实验（需批准）；
5. B `/ai-professional-headshot` 观察到 12/12。

## 4. 恢复条件

需要先开启 VPN，确认以下两条返回正常：

```bash
curl -I https://search.google.com/
curl -I https://sem.3ue.co/
```

然后重跑本周复盘；在此之前不做任何线上改动。
