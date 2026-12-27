# GET请求代理
实现一个部署在Cloudflare上的GET请求代理Serverless函数。

## 用法
假设`{{URL}}`是一个不带协议的URL（形如`baidu.com`）且支持HTTPS访问。

如果你指定部署根为仓库路径`/src/`，并通过Cloudflare Pages将本仓库部署到了`https://xxx.pages.dev/`，那么直接访问其下的`/api/url/{{URL}}`（这种情况下`{{URL}}`内不得再含斜杠），或向`/api/`发送任意请求（请求体为形如`{"url": "{{URL}}"}`的JSON）均可得到GET自目标URL的数据。