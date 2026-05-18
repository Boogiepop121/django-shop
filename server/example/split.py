# 模拟 HTTP 请求头中的 Authorization 字段值（auth 变量）
auth = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsIm5hbWUiOiJkb25nYmFvIn0.1234567890abcdef"

# 提取 token（核心代码）
token = auth.split(' ')[1]

# 打印结果
print("提取到的 token：")
print(token)