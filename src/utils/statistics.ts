import { openDB } from "idb";
import { v4 as uuidv4 } from "uuid";

export interface Statistic {
  id: string;
  name: string;
  value: number;
}

// Reuse the existing getDB pattern but for statistics
const getStatsDB = async () => {
  return openDB("StatisticsDB", 1, {
    upgrade(db) {
      db.createObjectStore("statistics");
    },
  });
};

// Reuse the existing save/load pattern
export const saveStatistics = async (stats: Statistic[]) => {
  const db = await getStatsDB();
  await db.put("statistics", stats, "stats");
};

export const loadStatistics = async (): Promise<Statistic[]> => {
  try {
    const db = await getStatsDB();
    const stats = await db.get("statistics", "stats");
    return stats || [];
  } catch (error) {
    console.error("Failed to load statistics:", error);
    return [];
  }
};

// Reuse the existing CRUD patterns from tree.ts
export const addStatistic = (stats: Statistic[], name: string): Statistic[] => {
  const newStat: Statistic = {
    id: uuidv4(),
    name,
    value: 0,
  };
  return [...stats, newStat];
};

export const updateStatistic = (
  stats: Statistic[],
  id: string,
  updates: Partial<Statistic>
): Statistic[] => {
  return stats.map((stat) => (stat.id === id ? { ...stat, ...updates } : stat));
};

export const deleteStatistic = (
  stats: Statistic[],
  id: string
): Statistic[] => {
  return stats.filter((stat) => stat.id !== id);
};
