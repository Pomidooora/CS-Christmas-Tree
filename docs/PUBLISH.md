# 上传到 GitHub 并开启下载页

## 上传

1. 新建 GitHub 仓库，建议名为 `team-christmas-tree`。如果要让访问者无需授权即可下载，请选择 **Public**。
2. 将交付 ZIP 解压，打开其中的 `team-christmas-tree` 文件夹。上传里面的文件和目录，使 `index.html`、`README.md`、`maker/`、`downloads/` 与 `posters/` 都在仓库根目录。如果使用 GitHub 网页上传，提交后检查目录层级和 `.nojekyll` 是否保留。

也可以在解压后的 `team-christmas-tree` 目录使用 Git。适用于刚建立的空仓库：

```sh
git init -b main
git add .
git commit -m "Publish team Christmas tree downloads and maker"
git remote add origin https://github.com/YOUR-ACCOUNT/team-christmas-tree.git
git push -u origin main
```

把 `YOUR-ACCOUNT` 换成你的 GitHub 用户名。

## 开启网站

1. 仓库中打开 **Settings → Pages**。
2. 将 **Source** 设为 **Deploy from a branch**，分支选 **main**，目录选 **/(root)**，点击 **Save**。
3. 等 GitHub Pages 部署完成后，打开 Pages 显示的地址。项目网址通常形如 `https://YOUR-ACCOUNT.github.io/team-christmas-tree/`。

用该地址分享下载首页。想单发给别人某支队伍，右键复制首页对应的 ZIP 下载链接。若只用 GitHub 仓库页面，点 ZIP 文件的下载按钮也能取得文件。

## 上线确认

用未登录 GitHub 的浏览器访问 Pages 首页，分别打开四个版本、下载两个 ZIP，再打开制作器，用一张测试照片导出并打开一份 HTML。
