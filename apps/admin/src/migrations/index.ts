import * as migration_20260531_162200_add_pages_versions from "./20260531_162200_add_pages_versions";

export const migrations = [
  {
    up: migration_20260531_162200_add_pages_versions.up,
    down: migration_20260531_162200_add_pages_versions.down,
    name: "20260531_162200_add_pages_versions",
  },
];
