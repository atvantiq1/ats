import Link from "next/link";

/** Where this page sits in the site. The last crumb is the current page. */
export function Breadcrumbs({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-medium text-text">
                  {crumb.name}
                </span>
              ) : (
                <>
                  {/* Padding widens the tap area without moving the text. */}
                  <Link href={crumb.path} className="-mx-1 -my-2 inline-block px-1 py-2 hover:text-brand-strong">
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
