# Task Manager 可兼容服务端的 Workbench 接口

- **Date:** 2026-11-30
- **Type:** fix
- **Scope:** `task-manager`, `server`, `web`

[English](2026-11-30-task-manager-workbench-iface.md)

Task Manager 现在按服务端的不透明接口契约声明由宿主提供的应用中心图标，因此服务端能够接受插件的 Workbench 需求并挂载该模块。Web 包清单也已保留唯一有效的 `exports` 字段。
