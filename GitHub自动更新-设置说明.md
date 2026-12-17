# Hill Watch · 网页版上传与自动更新

HillWatch 使用 GitHub Actions 在境外服务器抓取新闻，重新生成网页，并通过 GitHub Pages 发布。设置完成后，每天北京时间 8:00、13:00、18:00 自动运行。

## 一、创建仓库

1. 登录 GitHub。
2. 打开 https://github.com/new 。
3. Repository name 填写 `hillwatch`。
4. Visibility 选择 `Public`（GitHub 免费账号的 Pages 需要公开仓库）。
5. 不要勾选 Add a README file。
6. 点击 Create repository。

## 二、上传文件

1. 下载并解压 `hillwatch-github-v2.zip`。
2. 在新建的仓库页面点击 uploading an existing file。
3. 把解压得到的整个文件夹拖到上传区域。必须包含隐藏的 `.github` 文件夹。
4. 等待文件列出，确认能看到 `.github`、`preview`、`scripts`、`package.json`。
5. 点击 Commit changes。

不要在压缩包状态下直接上传 ZIP；GitHub 网页上传需要解压后的文件。

## 三、开启自动更新

1. 仓库页面点击 Actions。
2. 左侧选择 Hill Watch 每日自动更新与发布。
3. 如果出现 Enable workflow，点击启用。
4. 点击 Run workflow，选择 main 分支，再确认运行。
5. 等待约 1–3 分钟，直到所有步骤显示绿色对勾。

## 四、开启网页发布

1. 仓库页面点击 Settings。
2. 左侧点击 Pages。
3. Build and deployment 中的 Source 选择 GitHub Actions。
4. 再次进入 Actions，手动 Run workflow 一次。
5. 运行结束后，打开该次运行页面中的 `page_url`，或到 Settings → Pages 点击 Visit site。

网址格式通常为：

```text
https://你的用户名.github.io/hillwatch/
```

## 五、以后如何更新

无需每天操作。GitHub 会自动在以下时间运行：

| 运行时间（北京时间） | 说明 |
| --- | --- |
| 08:00 | 抓取新闻并更新网页 |
| 13:00 | 抓取新闻并更新网页 |
| 18:00 | 抓取新闻并更新网页 |
| 每 3 天 09:17 左右 | 核对人物档案，完成后自动通知网页重建 |

人物档案核对会访问国会传记镜像、白宫、国防部、CIA、FBI、NSA 等官方简介。个别网站屏蔽自动访问时会保留上一版，不会清空档案。

GitHub 的定时任务偶尔可能延迟数分钟。只有仓库连续 60 天没有活动时，定时任务才可能被自动暂停；手动运行一次即可恢复。

## 注意事项

- GitHub Pages 网址任何人都可以访问；不转发链接即可用于小范围内部试用，但它不是密码保护的网站。
- 不要向他人透露 GitHub 密码、验证码或访问令牌。
- 上传后如需我协助排查，可以提供仓库网址和 Actions 报错截图，不要提供密码。
