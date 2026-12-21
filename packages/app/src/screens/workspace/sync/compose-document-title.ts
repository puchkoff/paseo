function normalize(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/** `<tab> — <workspace> — <project>`, skipping blank parts and ones that repeat an earlier part. */
export function composeDocumentTitle(parts: {
  tab: string;
  workspace: string | null | undefined;
  project: string | null | undefined;
}): string {
  const title: string[] = [];
  for (const raw of [parts.tab, parts.workspace, parts.project]) {
    const part = normalize(raw);
    if (!part) {
      continue;
    }
    const repeats = title.some((kept) => kept.toLocaleLowerCase() === part.toLocaleLowerCase());
    if (!repeats) {
      title.push(part);
    }
  }
  return title.join(" — ");
}
