# 支付反欺诈审核策略工作台

[在线体验](https://tianqinzhan-del.github.io/payment-risk-console/)　·　[查看项目 PDF](https://tianqinzhan-del.github.io/payment-risk-console/case.pdf)　·　[展天勤](https://github.com/tianqinzhan-del)

本项目比较每日 100 个审核名额下的 11 种分配方案，展示模型回测结果和策略切换条件。可以调整处置规则优先级、查看受影响笔数，并试用验证与申诉流程。

## 查看示例

- 在策略评审中比较 C 类保底 50 席与全局排序。复核期多筛中 99 笔欺诈，C 类正常交易入审率增幅高于 5 个百分点的切换上限。
- 在配额试算中改成 45 席。查看滚动发布监测，检查整期达标后仍然存在的短期波动。
- 在分级处置中点击“构造冲突”。调整优先级并重新检查后可启用模拟版本。
- 在验证与申诉中建立 L3 模拟工单，体验重点复核、二次确认和申诉撤销。

## 运行与数据

静态 HTML、CSS 和 JavaScript，无需构建。可在仓库根目录运行 python -m http.server 8000 --bind 127.0.0.1，然后在浏览器中打开 http://127.0.0.1:8000/ 。也可使用支持静态资源的托管服务，保留相对目录结构即可。

results.js 存放 IEEE-CIS Fraud Detection 匿名交易研究的汇总结果。页面不包含原始交易明细。处置与发布均为模拟操作，记录保存在本机浏览器。请勿录入真实客户信息。
