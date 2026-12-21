import { useSessionStore } from "@/stores/session-store";

export function useHostHomeDirectory(serverId: string | null): string | null {
  return useSessionStore((state) =>
    serverId ? (state.sessions[serverId]?.serverInfo?.homeDirectory ?? null) : null,
  );
}
