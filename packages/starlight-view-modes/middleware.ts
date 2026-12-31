import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

import { setOriginalPageCanonical } from "./libs/canonical";
import { AdditionalModes } from "./libs/modes";
import { getRouteData, getSiteTitleHref } from "./libs/routeData";
import { updateSidebarAndPagination } from "./libs/sidebar";

export const onRequest = defineRouteMiddleware(async (context) => {
  const { starlightRoute } = context.locals;

  await updateSidebarAndPagination(starlightRoute);

  // The route pattern, unlike the pathname, excludes docs pages in a directory named like a mode.
  const isModeRoute = AdditionalModes.some(({ name }) =>
    context.routePattern.includes(`/${name}/`)
  );
  if (isModeRoute) setOriginalPageCanonical(starlightRoute.head);

  const routeData = await getRouteData(starlightRoute, context.locals.t);

  context.locals.starlightViewModes = routeData;
  starlightRoute.siteTitleHref = await getSiteTitleHref(
    starlightRoute.siteTitleHref,
    routeData
  );
});
