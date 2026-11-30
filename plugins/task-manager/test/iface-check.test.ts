/**
 * Task Manager's declared host requirements, as checked when its server module is loaded.
 *
 * - Given the plugin's generated interface table and the server's generated platform table,
 *   when its manifest requirements are checked, the Workbenches contract is compatible.
 */
import { describe, expect, it } from "vitest";
import ts from "typescript";
import { parseManifest } from "@prismshadow/penguin-core/kernel";
import type { IfaceTable } from "@prismshadow/penguin-core/kernel";
import pluginTable from "../ifaces.json" with { type: "json" };
import serverTable from "../../../packages/server/src/ifaces.json" with { type: "json" };
import { checkIfaces, ifaceQuestions } from "../../../packages/server/src/plugin/iface-check.js";

describe("Task Manager host interfaces", () => {
  it("passes the server's generated iface check", () => {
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
