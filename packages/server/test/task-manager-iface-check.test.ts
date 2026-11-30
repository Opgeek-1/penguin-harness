/**
 * Task Manager's declared host requirements, as checked when its server module is loaded.
 *
 * - Given the plugin's generated interface table and the server's generated platform table,
 *   when its manifest requirements are checked, the Workbenches contract is compatible.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import ts from "typescript";
import { parseManifest } from "@prismshadow/penguin-core/kernel";
import type { IfaceTable } from "@prismshadow/penguin-core/kernel";
import serverTable from "../src/ifaces.json" with { type: "json" };
import { checkIfaces, ifaceQuestions } from "../src/plugin/iface-check.js";

const pluginTable = JSON.parse(
  readFileSync(new URL("../../../plugins/task-manager/ifaces.json", import.meta.url), "utf8"),
) as IfaceTable & { modules: Record<string, unknown> };

describe("Task Manager host interfaces", () => {
  it("passes the server's generated iface check", () => {
    expect(pluginTable.ifaces["@prismshadow/penguin-server#Workbenches"]).toBeDefined();
    const manifest = parseManifest(pluginTable.modules.TaskManagerModule);
    expect(
      checkIfaces(
        ts,
        serverTable as unknown as IfaceTable,
        pluginTable as unknown as IfaceTable,
        ifaceQuestions([manifest]),
      ),
    ).toEqual({ problems: [], uncompared: [] });
  });
});
