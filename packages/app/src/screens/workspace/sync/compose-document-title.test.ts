import { describe, expect, it } from "vitest";
import { composeDocumentTitle } from "./compose-document-title";

describe("composeDocumentTitle", () => {
  it("names the tab, workspace and project", () => {
    expect(
      composeDocumentTitle({ tab: "Fix login", workspace: "feat-auth", project: "paseo" }),
    ).toBe("Fix login — feat-auth — paseo");
  });

  it("drops a workspace named like its project", () => {
    expect(composeDocumentTitle({ tab: "Terminal", workspace: "paseo", project: "Paseo" })).toBe(
      "Terminal — paseo",
    );
  });

  it("drops blank parts", () => {
    expect(composeDocumentTitle({ tab: " Agent ", workspace: "main", project: null })).toBe(
      "Agent — main",
    );
    expect(composeDocumentTitle({ tab: "Agent", workspace: "  ", project: undefined })).toBe(
      "Agent",
    );
  });
});
