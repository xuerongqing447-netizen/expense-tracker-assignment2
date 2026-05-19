# 3-Minute Video Demonstration Script

## English Script

Hello, this is my Assignment 2 project, Expense Tracker Pro. It is a full-stack single-page web application built with React, Express, Node.js and MongoDB.

First, I will show the authentication function. A new user can register an account, and the password is hashed in the backend before being stored in the database. After login, the server returns a JWT token, and the frontend uses this token to access protected pages.

This is the main dashboard. It shows the total spending, the number of expense records, the monthly budget and the remaining budget. These values are calculated from the database records, so the dashboard updates when the user changes data.

Next, I will demonstrate the expense CRUD function. I can create a new expense item by entering the title, category, amount and date. The item appears immediately on the page without reloading the browser. I can also use the live search bar to filter expense records in real time. Then I can update this record and delete it. This shows create, read, update and delete operations for the ExpenseItem entity.

Now I will show the budget management page. A user can create monthly budgets for different categories, update the budget amount and delete old records. This is the second main CRUD entity.

Finally, I will login as an admin. The admin dashboard can view all users, change user roles or account status, and delete user accounts. It can also view activity logs such as login, logout and CRUD actions. This supports user management and activity auditing.

In summary, this project meets the assignment requirements by using a modern frontend library, a backend API, MongoDB database, JWT authentication, role-based access control, live search, and CRUD operations on multiple entities.

## 中文释义

大家好，这是我的 Assignment 2 项目，Expense Tracker Pro。它是一个全栈单页应用，使用 React、Express、Node.js 和 MongoDB 构建。

首先展示登录注册功能。用户可以注册账号，密码会在后端进行哈希处理后再存入数据库。登录成功后，服务器会返回 JWT，前端使用这个 token 访问受保护页面。

这是主仪表盘。它显示总支出、支出记录数量、月预算和剩余预算。这些数据来自数据库，所以用户修改数据后，页面会自动更新。

接下来展示支出记录的 CRUD 功能。用户可以输入标题、类别、金额和日期来创建支出记录。添加后页面不会刷新，记录会直接显示出来。用户也可以通过搜索框实时过滤支出记录，然后可以修改和删除记录。这体现了 ExpenseItem 实体的增删改查。

现在展示预算管理页面。用户可以为不同类别创建月预算，更新预算金额，也可以删除旧预算。这是第二个主要 CRUD 实体。

最后登录管理员账号。管理员可以查看所有用户，修改用户角色或账号状态，也可以删除用户账号。管理员还可以查看活动记录，例如登录、登出和增删改查行为。这体现了用户管理和活动审计功能。

总结来说，这个项目满足作业要求，包括现代前端框架、后端 API、MongoDB 数据库、JWT 登录认证、基于角色的权限控制、实时搜索，以及多个实体的 CRUD 操作。
