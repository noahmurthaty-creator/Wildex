import { Link } from '../lib/router';
import { GROUPS, GROUP_BY_ID } from '../data/classification';
import { SPECIES } from '../data/species';
import { Breadcrumb, Photo } from '../components/ui';
import type { GroupId } from '../data/types';

export default function Classifications({ groupId }: { groupId?: string }) {
  const group = groupId ? GROUP_BY_ID[groupId as GroupId] : undefined;
  if (groupId && !group) return <div className="px-4 py-24 text-center">Unknown classification. <Link to="/classifications" className="underline">See all</Link></div>;
  if (!group) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'Classifications' }]} />
        <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900">Classifications</h1>
        <p className="mt-2 max-w-3xl text-ink/75">Six browsing groups, each divided into smaller classifications. These are navigation groups, not equivalent taxonomic ranks: every species profile records its true taxonomy separately.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <Link key={g.id} to={`/classifications/${g.id}`} className="group overflow-hidden rounded-2xl bg-white ring-1 ring-sand-300/70 transition hover:-translate-y-1 hover:shadow-lg">
              <Photo title={g.coverArticle} alt={g.name} className="aspect-[16/9]" width={700} group={g.id} />
              <div className="p-5"><h2 className="font-display text-2xl font-semibold text-forest-900">{g.name}</h2><p className="mt-1 text-sm text-ink/75">{g.subcategories.length} subcategories · {SPECIES.filter((s) => s.group === g.id).length} species</p></div>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  const inGroup = SPECIES.filter((s) => s.group === group.id);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'Classifications', to: '/classifications' }, { label: group.name }]} />
      <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900">{group.name}</h1>
      <p className="mt-2 max-w-3xl text-ink/75">{group.description}</p>
      <p className="mt-3 max-w-3xl rounded-xl bg-sand-100 p-4 text-sm text-ink/80 ring-1 ring-sand-300/70"><strong>Taxonomic note.</strong> {group.taxonomicNote}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {group.subcategories.map((sub) => {
          const list = inGroup.filter((s) => s.subcategory === sub.id);
          const rep = list[0];
          return (
            <div key={sub.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-sand-300/70">
              <Link to={`/explore?group=${group.id}&sub=${sub.id}`} className="group block">
                {rep ? <Photo title={rep.wikipedia} alt={rep.commonName} className="aspect-[16/8]" width={600} group={rep.group} /> : <div className="grid aspect-[16/8] place-items-center bg-sand-200 text-sm text-forest-800/60">No species added yet</div>}
                <div className="p-4">
                  <div className="flex items-baseline justify-between"><h2 className="font-display text-xl font-semibold text-forest-900">{sub.name}</h2><span className="text-sm text-olive-500">{list.length}</span></div>
                  <p className="mt-1 text-sm text-ink/75">{sub.description}</p>
                </div>
              </Link>
              {sub.subgroups && (
                <div className="flex flex-wrap gap-1.5 border-t border-sand-200 p-3">
                  {sub.subgroups.map((sg) => (
                    <Link key={sg.id} to={`/explore?group=${group.id}&sub=${sub.id}&subgroup=${sg.id}`} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-forest-800 hover:bg-forest-800 hover:text-white">{sg.name} ({list.filter((s) => s.subgroup === sg.id).length})</Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
