# Task Manager 可兼容服务端的 Workbench 接口

- **Date:** 2026-11-30
- **Type:** fix
- **Scope:** `task-manager`, `server`, `web`

[English](2026-11-30-task-manager-workbench-iface.md)

服务端将 `Workbenches.appCenterIcon` 的声明改为与 Task Manager 原先生成的不透明 `IconImage` 契约一致，因此服务端能够接受插件的 Workbench 需求并挂载该模块。Web 包清单也已保留唯一有效的 `exports` 字段。
