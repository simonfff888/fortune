# 命理 · Fate Reading — 八字算命网站使用指南

一个八字命理排盘网站：
- 🌏 中英双语，一键切换（右上角按钮）
- 🔮 输入出生年月日时，自动排出四柱命盘（年柱/月柱/日柱/时柱、五行分布、生肖、纳音）
- 🔓 基础命盘免费看；完整解读（性格/事业/感情/财运/幸运指南/今日本周运势）1 美元解锁
- 💰 用 PayPal 收款，钱直接进你的 PayPal 账户
- 📱 手机/电脑自适应

---

## 1. 本地预览

双击 `index.html` 即可在浏览器打开。

## 2. 修改设置

所有设置都在 **`js/config.js`** 一个文件里：

| 想改什么 | 改哪里 |
| --- | --- |
| 网站名字 | `siteName` |
| 解锁价格 | `unlockPrice`（默认 1 美元） |
| 货币 | `currency` |
| PayPal 收款 | `paypalClientId` |

## 3. 设置 PayPal 收款（不设置就无法收款）

1. 在 [developer.paypal.com](https://developer.paypal.com) 创建应用，拿到 **Client ID**
2. 粘贴到 `js/config.js` 的 `paypalClientId` 里（替换 `YOUR_PAYPAL_CLIENT_ID`）
3. 如果你之前给小店网站（my-shop）申请过 Client ID，**直接复用同一个即可**

## 4. 排盘原理说明

- 节气用天文算法（太阳黄经）计算，日柱用儒略日推算，已用 1949-10-01（甲子日）、2024-02-10（甲辰日）等已知日期验证
- 出生时间按北京时间（UTC+8）计；23:00 后日柱按次日（通行排盘惯例）
- 节气交节时刻前后几分钟内出生的人，月柱判定可能有几分钟误差

## 5. 更新网站内容

解读文案在 `js/text.js`（中英文都在里面），改完保存后重新上传：

```bash
git add .
git commit -m "update"
git push
```
