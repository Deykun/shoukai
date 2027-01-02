import { describe, expect, it, vi } from "vitest";
import { defaultData, TypeNode } from "../../nodes/type/start/setup";
import { migrateDiagramStore } from "./migrateDiagramStore";

// persist needs localStorage, which the node test env doesn't have
vi.mock("zustand/middleware", async (importOriginal) => ({
  ...(await importOriginal<typeof import("zustand/middleware")>()),
  persist: (initializer: unknown) => initializer,
}));

const getPersisted = (place: string) => ({
  nodes: [
    {
      id: "start",
      type: "start",
      position: { x: 0, y: 0 },
      data: {
        ...defaultData,
        coreShortcuts: [
          {
            ...defaultData.coreShortcuts[0],
            detectionStrategy: { place, shouldRequireSpace: false },
          },
        ],
        shortcuts: [
          {
            ...defaultData.shortcuts[0],
            detectionStrategy: { place, shouldRequireSpace: true },
          },
        ],
      },
    },
  ],
  edges: [],
  cache: { nodesIndexById: {} },
});

const getPlaces = (state: ReturnType<typeof migrateDiagramStore>) => {
  const { coreShortcuts, shortcuts } = (state.nodes[0] as TypeNode).data;

  return [...coreShortcuts, ...shortcuts].map(
    (shortcut) => shortcut.detectionStrategy,
  );
};

describe("migrateDiagramStore", () => {
  it("v0: renames place middle to all and keeps the rest", () => {
    expect(getPlaces(migrateDiagramStore(getPersisted("middle"), 0))).toEqual([
      { place: "all", shouldRequireSpace: false },
      { place: "all", shouldRequireSpace: true },
    ]);
    expect(getPlaces(migrateDiagramStore(getPersisted("both"), 0))).toEqual([
      { place: "both", shouldRequireSpace: false },
      { place: "both", shouldRequireSpace: true },
    ]);
  });

  it("v0: adds start node to an empty diagram", () => {
    const empty = { nodes: [], edges: [], cache: { nodesIndexById: {} } };

    expect(migrateDiagramStore(empty, 0).nodes).toMatchObject([
      { type: "start", data: defaultData },
    ]);
    expect(migrateDiagramStore(empty, 1).nodes).toEqual([]);
  });

  it("current version: returns state untouched", () => {
    const persisted = getPersisted("all");

    expect(migrateDiagramStore(persisted, 1)).toBe(persisted);
  });
});
