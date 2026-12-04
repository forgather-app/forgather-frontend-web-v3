import { describe, expect, it } from "vitest";
import { groupNotificationsByDate } from "./groupNotificationsByDate";

describe("groupNotificationsByDate", () => {
  it("returns an empty array for an empty list", () => {
    expect(groupNotificationsByDate([])).toEqual([]);
  });

  it("groups a single item into a single date group", () => {
    const result = groupNotificationsByDate([
      { id: 1, createdAt: "2026-11-01T16:00:00" },
    ]);

    expect(result).toEqual([
      {
        date: "2026.11.01",
        items: [{ id: 1, createdAt: "2026-11-01T16:00:00" }],
      },
    ]);
  });

  it("merges consecutive items that share the same date", () => {
    const result = groupNotificationsByDate([
      { id: 1, createdAt: "2026-11-01T18:00:00" },
      { id: 2, createdAt: "2026-11-01T16:00:00" },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0]?.items).toHaveLength(2);
  });

  it("creates separate groups for different dates, preserving order", () => {
    const result = groupNotificationsByDate([
      { id: 1, createdAt: "2026-11-02T09:00:00" },
      { id: 2, createdAt: "2026-11-01T16:00:00" },
    ]);

    expect(result.map((group) => group.date)).toEqual([
      "2026.11.02",
      "2026.11.01",
    ]);
  });

  it("does not merge the same date when it is not consecutive", () => {
    const result = groupNotificationsByDate([
      { id: 1, createdAt: "2026-11-01T18:00:00" },
      { id: 2, createdAt: "2026-11-02T09:00:00" },
      { id: 3, createdAt: "2026-11-01T08:00:00" },
    ]);

    expect(result.map((group) => group.date)).toEqual([
      "2026.11.01",
      "2026.11.02",
      "2026.11.01",
    ]);
  });
});
