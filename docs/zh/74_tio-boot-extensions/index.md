# tio-boot-extensions

只需要数据库连接池、发邮件或对接对象存储时，可以直接使用 [tio-boot-extensions](https://github.com/io-nexus/tio-boot-extensions) 的子模块，不必引入后台管理系统。每个模块都有普通 Java 入口，不要求扫描注解。

## 按需求选模块

| 要解决的问题 | Maven artifactId | 入口 |
| --- | --- | --- |
| [初始化数据库与多数据源](./01.md) | `tio-boot-db` | `DbConfig` |
| [连接 Redis，区分多个缓存](./02.md) | `tio-boot-redis` | `RedisConfig` |
| [向其他实例上的 WebSocket 连接推送](./03.md) | `tio-boot-websocket-redis` | `RedisWebSocketRelay` |
| [发送短信](./04.md) | `tio-boot-sms` | `SmsMessage` 和厂商适配器 |
| [发送文本或 HTML 邮件](./05.md) | `tio-boot-mail` | `HtmlMail`、`SslMail` |
| [用 FreeMarker 渲染通知正文](./06.md) | `tio-boot-template` | `FreeMarkerText` |
| [接入 OAuth 第三方登录](./07.md) | `tio-boot-oauth` | `OAuthClient` |
| [对接七牛、MinIO 或 AWS S3](./08.md) | `tio-boot-storage` | `QiniuStorage`、`S3Storage` |

## 第一次接入

1. 先按[版本与依赖管理](../01_introduction/07.md)导入 `nexus.io:nexus-bom:1.0.0`。本章以 Java 8 和扩展源码 `1.0.0` 为准；如果 Maven 仓库无法解析构件，先按[仓库说明](https://github.com/io-nexus/tio-boot-extensions#readme)安装对应源码。
2. 在应用的 `dependencies` 中声明具体模块。根项目是聚合 POM，不能代替子模块。不使用 BOM 时，为各扩展显式指定 `<version>1.0.0</version>`。
3. 根据模块加载配置、创建对象或调用静态方法。凭据由服务端注入，不写进代码或前端页面。

例如，先在本地预览通知，不连接 SMTP 或 Redis，只需以下依赖和[模板示例](./06.md)：

```xml
<dependency>
  <groupId>nexus.io</groupId>
  <artifactId>tio-boot-template</artifactId>
</dependency>
```

## 哪些资源由应用管理

数据库和 Redis 在应用初始化时各启动一次。WebSocket 中继依赖 Redis，关闭时先停中继，再释放连接池。短信和对象存储的厂商 SDK 是可选依赖，应用需显式选择。发送通知、授予文件访问权、绑定账号前，仍需由业务代码判断当前用户是否有权执行操作。

若项目已经使用 [tio-boot-admin](../75_tio-boot-admin/index.md)，先看[内置配置的职责](../75_tio-boot-admin/03.md)，不要重复启动同名连接池。需要后台登录、文件记录或表管理时，再接入相应的 Admin 业务接口。
