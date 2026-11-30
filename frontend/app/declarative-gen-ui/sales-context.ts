// ADDED: the demo imports this file, but no Code tab or snippet on the page shows it (taken from the showcase demo the Code tab is built from).
import { useAgentContext } from "@copilotkit/react-core/v2";

import {
  dashboardCompositionContext,
  salesDatasetContext,
} from "../../_shared/ts/a2ui/sales-context"; // CHANGED: the showcase's _shared folder sits at frontend/_shared here

export function useSalesAnalystContext() {
  useAgentContext(salesDatasetContext);
  useAgentContext(dashboardCompositionContext);
}
