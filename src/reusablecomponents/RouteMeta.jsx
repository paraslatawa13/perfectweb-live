import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import MetaHelmet from "./MetaHelmet";
import { useMetaApi } from "../api/metas";
import { FALLBACK_META } from "../seo/pageMeta";

// Gives pages that don't render their own <MetaHelmet> a title, description
// and OG image. Only acts on slugs listed in FALLBACK_META; an admin entry
// for the slug, if one exists, is used instead of the fallback.
export default function RouteMeta() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/|\/$/g, "");
  const fallback = FALLBACK_META[slug];
  const [meta, setMeta] = useState(fallback);
  const { geMetabySlug } = useMetaApi();

  useEffect(() => {
    if (!fallback) return;
    setMeta(fallback);
    let alive = true;
    geMetabySlug(slug)
      .then((data) => {
        if (alive && data?.meta_title) setMeta({ ...fallback, ...data, meta_image: data.meta_image || fallback.meta_image });
      })
      .catch(() => {});
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!fallback) return null;
  return <MetaHelmet meta={meta} />;
}
