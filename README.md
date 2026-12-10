# 慢慢读 · 成人实用英语

网址 https://yolotd.github.io/english-reading/

面向只有少量词汇基础、希望使用英文界面并阅读日常文章的成人学习者。建议每天约30分钟，可拆成两次。

## 学习体系

- 120节主线，12单元，每单元第9课混合复习、第10课综合检查。
- 每课有重点词、明确语法名称、规则、结构、对比例句、常见误解和语法检测。
- 成人材料包括设置、权限、文件、订阅、邮件、帮助文档、工作流程与资讯。
- 3000个频率排序词条的独立学习路线，专项每日最多8个新词，每组4个，课程中新收的词会占用专项额度，过载时暂停新增。
- 课程学完后按第1、3、7、14、30天安排复习，随后每30天继续巩固。提前练习不推进正式间隔。
- 12个英文界面模拟，检验保存、覆盖、权限、续费、删除等任务，保存首次与后续结果。
- 8篇独立原创阅读、真实英文网站链接和自由粘贴阅读。

## 每天怎么用

前15分钟完成到期词与一组新词，后15分钟学习语法、例句和一段文章。到期课程优先重温，错题回到短间隔。每周安排集中复习与泛读日。新课、复习次数与词库数量均不等于独立阅读能力，需继续用陌生材料检验。

## 运行与测试

无需安装依赖或构建。

```sh
python -m http.server 5173 --directory site
node --test tests/*.test.js
```

浏览器打开 http://localhost:5173 。测试要求Node.js22或以上。安装Playwright后可运行 `node tests/browser.cjs`、`node tests/all-lessons.cjs` 和 `node tests/adult-features.cjs`，环境变量TEST_URL可指向线上网址。

GitHub Actions测试后将site目录部署到GitHub Pages。

## 数据与备份

学习记录与保存的文章仅在当前浏览器，不自动跨设备同步。清除浏览器数据前到设置导出，其他设备可导入。V2单独保存，新课程编号不与旧60课混用。首次升级会带入旧词库和保存文章，旧完成记录以摘要显示，完整原始记录仍可从设置导出。

查词显示常见义，不能保证任意语境的精确翻译。自由阅读没有自动全文翻译。选用浏览器朗读时，声音能力依设备而异。

## 方法依据与边界

结合明确词汇语法教学、可理解阅读、主动回忆、间隔练习和流畅度训练。

- Nation，The Four Strands，https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/1996-Four-strands.pdf
- Norris与Ortega，二语教学元分析，https://doi.org/10.1111/0023-8333.00136
- Nakanishi，泛读元分析，https://doi.org/10.1002/tesq.157
- Dunlosky等，学习策略综述，https://pubmed.ncbi.nlm.nih.gov/26173288/

这些研究支持组成活动，不证明本网页对每个人的效果。复习日期是透明的教学安排，未标称FSRS或个人最优间隔。3000词是可学习词库规模，不能当作已教授或已掌握词数。课程原创文章不冒充美国新闻原文。真实网站另行链接，内容和难度会变化。

## 许可

程序与原创教学内容采用MIT许可。开放词典数据来自 skywind3000/ECDICT，保留在site/vendor中的上游MIT许可证与取数说明。词频来自BNC语料排序，不是美国网络专用词频表。数据来源 https://github.com/skywind3000/ECDICT ，提交39cfb9672c0906b63569e0453c2e6abfb9ab182a。
