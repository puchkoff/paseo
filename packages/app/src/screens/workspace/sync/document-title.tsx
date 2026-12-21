import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { isNative } from "@/constants/platform";
import { WorkspaceTabPresentationResolver } from "@/screens/workspace/workspace-tab-presentation";
import type { WorkspaceTabDescriptor } from "@/screens/workspace/workspace-tabs-types";
import { useWorkspace } from "@/stores/session-store-hooks";
import type { WorkspaceRef } from "@/workspace/ref";
import { composeDocumentTitle } from "./compose-document-title";

function DocumentTitleEffect({
  label,
  titleState,
  workspaceName,
  projectName,
}: {
  label: string;
  titleState: "ready" | "loading";
  workspaceName: string | null;
  projectName: string | null;
}) {
  const { t } = useTranslation();
  useEffect(() => {
    if (isNative || typeof document === "undefined") {
      return;
    }
    const tabLabel =
      titleState === "loading"
        ? t("workspace.tabs.loading")
        : label.trim() || t("workspace.tabs.fallback.workspace");
    document.title = composeDocumentTitle({
      tab: tabLabel,
      workspace: workspaceName,
      project: projectName,
    });
  }, [label, titleState, workspaceName, projectName, t]);

  return null;
}

/** Titles the window after a tab, its workspace and project, so window switchers tell windows apart. */
export function TabDocumentTitle({
  tab,
  workspace,
}: {
  tab: WorkspaceTabDescriptor;
  workspace: WorkspaceRef;
}) {
  const descriptor = useWorkspace(workspace.serverId, workspace.workspaceId);
  return (
    <WorkspaceTabPresentationResolver tab={tab} workspace={workspace}>
      {(presentation) => (
        <DocumentTitleEffect
          label={presentation.label}
          titleState={presentation.titleState}
          workspaceName={descriptor?.name ?? null}
          projectName={descriptor?.projectDisplayName ?? null}
        />
      )}
    </WorkspaceTabPresentationResolver>
  );
}
