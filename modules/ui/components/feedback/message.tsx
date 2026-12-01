import { Group, Paper, Text } from "@mantine/core";
import {
  IconAlertCircle,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

const tones = {
  info: [IconInfoCircle, "var(--mantine-color-blue-filled)"],
  success: [IconCircleCheck, "var(--carbon-success)"],
  warning: [IconAlertCircle, "var(--carbon-warning)"],
  error: [IconCircleX, "var(--carbon-danger)"],
} satisfies Record<string, [typeof IconInfoCircle, string]>;

export function Message({
  tone = "info",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  const [Icon, color] = tones[tone];
  return (
    <Paper
      withBorder
      radius={0}
      px="sm"
      py="xs"
      role={tone === "error" ? "alert" : "status"}
      style={{ borderInlineStart: `3px solid ${color}` }}
    >
      <Group gap="xs" wrap="nowrap">
        <Icon size={18} color={color} aria-hidden style={{ flexShrink: 0 }} />
        <Text>{children}</Text>
      </Group>
    </Paper>
  );
}
