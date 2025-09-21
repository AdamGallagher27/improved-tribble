"use client";

import SceneTree from "@/components/SceneTree";
import StatisticsEditor from "@/components/StatisticsEditor";
import { TreeNode } from "@/types";
import { loadTree } from "@/utils/tree";
import { useEffect, useState } from "react";

export default function Home() {
  const [isOnEditPage, setIsOnEditPage] = useState(true);
  const [currentTree, setCurrentTree] = useState<TreeNode[] | null>(null);

  useEffect(() => {
    loadTree().then(setCurrentTree);
  }, [isOnEditPage]);

  return (
    <div className="m-10 flex flex-col gap-4">
      <h1 className="text-2xl font-bold mb-10">Engine V1</h1>
      <button
        onClick={() => setIsOnEditPage(!isOnEditPage)}
        className="w-48 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition-colors font-semibold"
      >
        {isOnEditPage ? "Go to Play Page" : "Go to Edit Page"}
      </button>
      {isOnEditPage ? (
        <div>
          <div className="border-1 p-4">
            <h1 className="text-1xl font-bold mb-10">Statistics Editor</h1>
            <StatisticsEditor />
          </div>
          <div className="border-1 p-4">
            <h1 className="text-1xl font-bold mb-10">Scene Tree Editor</h1>
            <SceneTree />
          </div>
        </div>
      ) : (
        <div>
          <div>Play page</div>
          {JSON.stringify(currentTree)}
        </div>
      )}
    </div>
  );
}
