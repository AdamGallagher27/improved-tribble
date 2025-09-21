export type StatType = "number" | "string" | "boolean";

export interface Statistic {
  id: string;
  name: string;
  type: StatType;
  value: number | string | boolean;
}

export interface ResponseOption {
  id: string;
  text: string;
  action: "changeStat" | "changeScene" | "endGame" | "goToMenu" | "testStat";
  targetId?: string;
  statName?: string;
  statValue?: number;
  statTestPass?: string;
  statTestFail?: string;
}

export interface TreeNode {
  title?: string;
  id: string;
  layer: number;
  children?: TreeNode[];
  text?: string;
  // Should run on init
  // this should take in stat check + options for multiple outcomes
  // outcomes should be end game go to menu or change scene etc
  initStatCheckCallBack?: any;
  responseOptions?: ResponseOption[];
  allowOptions: boolean;
  noOptionAllowedTargetID?: string;
}
