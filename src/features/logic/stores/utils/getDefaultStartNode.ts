import { generateId } from "@/utils/ids";

import { defaultData, TypeNode } from "../../nodes/type/start/setup";
import { NODE_TYPE } from "../../nodes/type/types";

export const getDefaultStartNode = (): TypeNode => ({
  id: generateId(NODE_TYPE.START),
  type: NODE_TYPE.START,
  position: { x: 0, y: 0 },
  data: defaultData,
});
