# Task Manager loads with the server's Workbench interface

- **Date:** 2026-11-30
- **Type:** fix
- **Scope:** `task-manager`, `server`, `web`

[中文版](2026-11-30-task-manager-workbench-iface.zh.md)

Task Manager now declares the host-backed App Center icon using the server's opaque interface contract, so the server accepts the plugin's Workbench requirements and can mount the module. The web package manifest also has one valid `exports` field.
