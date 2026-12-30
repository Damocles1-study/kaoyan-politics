# 政治复盘中心

**[在线体验 · 图书馆的队伍为什么变短了？](https://damocles1-study.github.io/kaoyan-politics/讲义/演示.html)** · [打开复盘中心](https://damocles1-study.github.io/kaoyan-politics/) · [整卷模考](https://damocles1-study.github.io/kaoyan-politics/套卷/套卷.html) · [练习统计](https://damocles1-study.github.io/kaoyan-politics/题库/统计.html)

我备考时常常读完一节，想找几道对应的题练手。这个复盘中心把题号放到了讲义末尾。做完可以带着进度回到刚才那一段。

[![图书馆案例讲义和本节三题，完成练习后返回，单选、多选和整节都显示勾号](docs/screenshots/lesson.png)](https://damocles1-study.github.io/kaoyan-politics/讲义/演示.html#practice)

讲义里的平均等待时间从 7 分钟降到 4 分钟，客流也少了近一半。到底是新窗口起了作用，还是人变少了？先想好自己的判断，再点「本节一起刷」。图中三个勾表示相关题都做过，答错的也算一次作答。

> 本页截图取自 Chrome 实际运行的原创小节。情境、数字与三道题均为演示编写，复用正式讲义和练习引擎。演示记录只存在当前标签页，不计入正式统计。

## 想不起一句话时，先留几个提示

[![打开背诵模式后，四处关键词已揭开两处，底部面板还能按颜色调整遮挡范围](docs/screenshots/recite.png)](https://damocles1-study.github.io/kaoyan-politics/讲义/演示.html)

点「背诵模式」，试着复述留白处。点一个色块只看那里，按 **N** 逐个揭开。也可以只遮住绿色的方法和橙色的易错点。

## 做完这一节，再回到那句话

[试做两道单选和一道多选](https://damocles1-study.github.io/kaoyan-politics/题库/演示.html?p=my&t=all&ch=1&fm=one)。单选点击即判，多选可以改选，提交后才判分。

[![第 1 题误选 A，解析提示还缺少对照条件，下方链接可回到对应小节](docs/screenshots/feedback.png)](https://damocles1-study.github.io/kaoyan-politics/题库/演示.html?p=my&t=all&ch=1&fm=one)

选 A 把两件同时发生的事当成了唯一的因果关系。点「本题知识点」重读原段，或做完三题再点「回讲义原位」。从长讲义中途跳出去时，也能接着往下读。

## 三题做对两题，为什么只得一半分？

[![模考交卷后显示答对两道单选、多选漏选，得分为 2 分，满分 4 分](docs/screenshots/score.png)](https://damocles1-study.github.io/kaoyan-politics/题库/演示.html?p=my&t=all&ch=1&fm=exam)

在[三题模考](https://damocles1-study.github.io/kaoyan-politics/题库/演示.html?p=my&t=all&ch=1&fm=exam)中，两道单选各 1 分，多选 2 分。图中多选少选了一项，按题数算正确率约 67%，按分值算得分率 50%。点「错题再练」只做漏掉的那一题。

## 为什么讲义要记住来路

[第一版](https://github.com/Damocles1-study/kaoyan-politics/commit/08135bc5220dac5c69d927de02a78ec0656cbb38)有五科题库和开头几节讲义。内容多起来以后，按整章刷题常常会遇到还没读到的部分。于是把每节的题号、讲义地址和段落标题[一同带进练习页](https://github.com/Damocles1-study/kaoyan-politics/commit/68162affa6cade5039aff50ea2c62fc5e587b458)。后来做整卷也想随时回查，便加了[知识点弹窗](https://github.com/Damocles1-study/kaoyan-politics/commit/a01c9ee2794c9a7c414a0ccdbbcb95acb5962934)，关掉后仍在原题。

另一个问题是识别错字。「具有」和「只有」只差一个字，判断却可能相反。一次[校对记录](https://github.com/Damocles1-study/kaoyan-politics/commit/3230701308fbcc51f2964eae0770e5fdc24e2899)里，用 PDF 文字层、Vision 识别结果和原页图像相互比对，集中订正了 95 处。仍有疑问的选项保留「对照习题本」提示。部分分析题因原资料缺页只保留了答案，整卷分析题需要自己估分。

## 使用与维护

- 网页由原生 HTML、CSS、JavaScript 构成，借助 AI 持续开发。在已有源码根目录运行 `python3 -m http.server 8002 --bind 127.0.0.1`，打开 `http://127.0.0.1:8002/`。整卷讲义弹窗需要通过 HTTP 读取相邻页面。
- 正式练习进度保存在本机浏览器中。[整卷成绩与分章练习分开记账](https://github.com/Damocles1-study/kaoyan-politics/commit/b89968d058aae642551cf693acedc9f1be044d1c)。换设备前可到统计页导出，导出范围和模考草稿的限制见[维护说明](docs/maintenance.md)。
- [讲义链接检查](tests/links.cjs)逐页检查原有 39 个讲义页的 665 个练习入口和 1,161 条已有的题目知识点回链。[交互测试](tests/study.cjs)另测遮词、回跳、成绩、错题和手机触摸操作。

历史试题、教材和原有解析归原权利人所有，仅供个人复习。演示不加载正式题库。艺术主题的图像出处见[素材来源](assets/skin/art/CREDITS.md)。
