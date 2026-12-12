# 项目级规则（my-web）

## 任务完成后必须提交 commit

这是本项目的强制规则，**每个任务结束都要遵守**：

1. **一个任务做完就提交一次**。不要攒着多个任务一起提交，也不要把没做完的中间状态提交上去。
2. **只提交本次任务里自己改动过的文件**。用 `git add <具体文件>` 逐个暂存，禁止 `git add .` / `git add -A` / `git commit -a`，以免把工作区里别人或历史遗留的改动裹进来。
3. **提交信息用简体中文写清楚**。采用 Conventional Commits 前缀（`feat:` / `fix:` / `docs:` / `test:` / `chore:` / `refactor:` 等），冒号后用中文描述"改了什么、为什么"，必要时加正文说明细节。
4. **不要推送**（`git push`）除非用户明确要求。
5. 提交前先 `git status --short` 确认：暂存区里只有属于本任务的文件；发现无关改动就留在工作区不动。

示例：

```bash
git status --short                      # 确认本次改动的文件
git add src/pages/index.astro          # 只加自己改过的
git commit -m "fix: 修正首页标题的换行溢出"
```
