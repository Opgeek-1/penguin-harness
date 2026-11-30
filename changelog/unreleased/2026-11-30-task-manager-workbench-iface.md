# Task Manager loads with the server's Workbench interface

- **Date:** 2026-11-30
- **Type:** fix
- **Scope:** `task-manager`, `server`, `web`

[中文版](2026-11-30-task-manager-workbench-iface.zh.md)

The server aligned its `Workbenches.appCenterIcon` declaration with the opaque `IconImage` contract that Task Manager already generated. This lets the server accept the plugin's Workbench requirements and mount the module. The web package manifest also has one valid `exports` field.
