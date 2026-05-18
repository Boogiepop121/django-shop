# Python Shop

Python Shop 是一个前后端分离的商城系统示例项目，后端基于 Django / Django REST Framework，前端基于 Vue 3、Vite、TypeScript 与 Ant Design Vue。项目包含商品、分类、用户、评论、后台管理等商城常见模块，适合学习、二次开发和课程/面试项目展示。

## 项目结构

```text
python_shop-master/
├── server/                 # Django 后端服务
│   ├── manage.py
│   ├── requirements.txt    # Python 依赖
│   ├── server/             # Django 项目配置
│   └── myapp/              # 业务应用代码
├── web/                    # Vue3 + Vite 前端项目
│   ├── package.json
│   ├── vite.config.ts
│   └── src/
├── python_shop.sql         # MySQL 数据库初始化脚本
└── README.md
```

## 技术栈

### 后端

- Python 3.8+
- Django 3.2.11
- Django REST Framework 3.13.0
- MySQL
- PyMySQL
- django-cors-headers

### 前端

- Vue 3
- Vite 4
- TypeScript
- Pinia
- Vue Router
- Ant Design Vue
- Axios

## 环境准备

请先安装以下环境：

- Python 3.8 或更高版本
- MySQL 5.7/8.0
- Node.js 16 或更高版本
- npm、pnpm 或 yarn

## 后端启动

进入后端目录：

```bash
cd server
```

建议创建并激活虚拟环境：

```bash
python -m venv .venv
```

Windows PowerShell：

```powershell
.\.venv\Scripts\Activate.ps1
```

安装依赖：

```bash
pip install -r requirements.txt
```

创建数据库：

```sql
CREATE DATABASE IF NOT EXISTS python_shop DEFAULT CHARSET utf8 COLLATE utf8_general_ci;
```

导入初始化数据。在 MySQL 命令行中执行：

```sql
USE python_shop;
SOURCE ../python_shop.sql;
```

根据本地 MySQL 配置修改 `server/server/settings.py` 中的数据库连接信息：

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'python_shop',
        'USER': 'root',
        'PASSWORD': 'root',
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}
```

执行数据库迁移：

```bash
python manage.py makemigrations
python manage.py migrate
```

启动后端服务：

```bash
python manage.py runserver 0.0.0.0:8000
```

后端默认访问地址：

```text
http://127.0.0.1:8000
```

## 前端启动

进入前端目录：

```bash
cd web
```

安装依赖：

```bash
npm install
```

确认接口地址配置。当前接口地址位于 `web/src/store/constants.ts`：

```ts
const BASE_URL = 'http://127.0.0.1:8000'
```

启动开发服务：

```bash
npm run dev
```

前端默认访问地址：

```text
http://127.0.0.1:5173
```

## 构建部署

前端构建：

```bash
cd web
npm run build
```

构建产物会生成到：

```text
web/dist
```

后端部署时请注意：

- 修改 `server/server/settings.py` 中的数据库、`SECRET_KEY`、`DEBUG`、`ALLOWED_HOSTS` 等配置
- 生产环境建议关闭 `DEBUG`
- 上传文件目录为 `server/upload/`
- 静态资源、反向代理和 HTTPS 建议通过 Nginx 配置

## 常用命令

后端：

```bash
cd server
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

前端：

```bash
cd web
npm install
npm run dev
npm run build
npm run preview
```

## 注意事项

- 当前项目包含本地开发配置，发布到公网前请检查敏感信息。
- 不建议将本地虚拟环境、依赖目录、构建产物、IDE 配置、缓存文件提交到 GitHub。
- 如果需要公开演示项目，建议使用新的数据库账号和新的 Django `SECRET_KEY`。
- 若前端请求失败，请检查 `web/src/store/constants.ts` 中的 `BASE_URL` 是否与后端地址一致。

## License

本项目仅供学习和交流使用。
