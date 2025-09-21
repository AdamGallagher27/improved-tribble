import { openDB } from "idb";

export const getDB = async () => {
  return openDB("SceneTreeDB", 1, {
    upgrade(db) {
      db.createObjectStore("scenes");
    },
  });
};
