import { v4 as uuidv4 } from "uuid";
import { getDB } from "./idb";
import { TreeNode } from "@/types";

export const addNodeToTree = (
  nodes: TreeNode[],
  parentId: string,
  layer: number
): TreeNode[] => {
  const newNode: TreeNode = {
    id: uuidv4(),
    layer: layer + 1,
    children: [],
    allowOptions: true,
  };

  return nodes.map((node) => {
    if (node.id === parentId) {
      return { ...node, children: [...(node.children || []), newNode] };
    }
    if (node.children) {
      return {
        ...node,
        children: addNodeToTree(node.children, parentId, layer),
      };
    }
    return node;
  });
};

export const removeNodeFromTree = (
  nodes: TreeNode[],
  nodeId: string
): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== nodeId)
    .map((node) => {
      if (node.children) {
        return { ...node, children: removeNodeFromTree(node.children, nodeId) };
      }
      return node;
    });
};

export const createDefaultTree = (): TreeNode[] => [
  {
    id: "1",
    layer: 0,
    children: [],
    allowOptions: true,
  },
];

// IDB operations
export const saveTree = async (treeData: TreeNode[]) => {
  const db = await getDB();
  console.log(treeData);
  await db.put("scenes", treeData, "tree");
};

export const loadTree = async (): Promise<TreeNode[] | null> => {
  try {
    const db = await getDB();
    return await db.get("scenes", "tree");
  } catch (error) {
    console.error("Failed to load:", error);
    return null;
  }
};

export const getAllSceneNames = (node: TreeNode): string[] => {
  let names: string[] = [];

  // Add current node's title if it exists
  if (node.title) {
    names.push(node.title);
  }

  // Recursively get children's scene names
  if (node.children && node.children.length > 0) {
    for (const child of node.children) {
      names = names.concat(getAllSceneNames(child));
    }
  }

  return names;
};
