import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { githubUsername } from '@/content/profile';
import { getGitHubActivity } from '@/lib/github';
import { SectionHeading } from '@/components/ui/primitives';

/** GitHub's own contribution greens (light and dark values live in globals.css). */
const levelClass = ['bg-[var(--gh-0)]', 'bg-[var(--gh-1)]', 'bg-[var(--gh-2)]', 'bg-[var(--gh-3)]', 'bg-[var(--gh-4)]'];

/** Server component: live contribution graph and profile stats, cached and refreshed every 6 hours. */
export async function GitHubActivity() {
  const activity = await getGitHubActivity(githubUsername);
  const profileUrl = `https://github.com/${githubUsername}`;

  const weeks = activity ? Math.max(...activity.days.map((day) => day.week)) + 1 : 0;
  // Phones show only the most recent weeks so the graph fits the screen without sideways scrolling.
  const mobileWeeks = Math.min(26, weeks);
  const mobileStart = weeks - mobileWeeks;
  const stats = activity
    ? [
        { label: 'Contributions this year', value: activity.total },
        { label: 'Public repositories', value: activity.repos },
        { label: 'Stars earned', value: activity.stars },
        { label: 'Followers', value: activity.followers },
      ].filter((stat) => stat.value !== undefined)
    : [];

  return (
    <section id="github" className="py-[clamp(4rem,10vw,8rem)]">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="07"
            eyebrow="Open source"
            title={
              <>
                Shipping, <span className="serif-accent text-[var(--gh-ink)]">every week</span>.
              </>
            }
          />
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn self-start border border-transparent bg-[#238636] text-white hover:bg-[#2ea043] lg:self-auto">
            <FaGithub size={16} /> @{githubUsername} <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="card mt-12 p-6 sm:p-8">
          {activity ? (
            <>
              <dl className="mb-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-sm text-muted">{stat.label}</dt>
                    <dd className="text-[clamp(2rem,4vw,3rem)] font-medium leading-none tracking-[-0.04em]">{stat.value?.toLocaleString('en-US')}</dd>
                  </div>
                ))}
              </dl>
              <p className="mb-3 text-xs text-subtle sm:hidden">Last 6 months</p>
              <div className="pb-2">
                <div
                  role="img"
                  aria-label={`${activity.total} GitHub contributions in the last year`}
                  className="grid gap-[3px] [grid-template-columns:repeat(var(--cols-m),minmax(0,1fr))] sm:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
                  style={{ '--cols': weeks, '--cols-m': mobileWeeks, gridTemplateRows: 'repeat(7, minmax(0, 1fr))', gridAutoFlow: 'column' } as React.CSSProperties}
                >
                  {activity.days.map((day) => (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                      className={`aspect-square rounded-[2px] [grid-column:var(--c-m)] sm:rounded-[3px] sm:[grid-column:var(--c)] ${day.week < mobileStart ? 'max-sm:hidden' : ''} ${levelClass[day.level] ?? levelClass[0]}`}
                      style={{ '--c': day.week + 1, '--c-m': day.week - mobileStart + 1, gridRow: day.weekday + 1 } as React.CSSProperties}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-1.5 text-xs text-subtle">
                Less
                {levelClass.map((cls) => (
                  <span key={cls} className={`h-3 w-3 rounded-[3px] ${cls}`} />
                ))}
                More
              </div>
            </>
          ) : (
            <p className="text-muted">
              Live activity is temporarily unavailable.{' '}
              <a href={profileUrl} className="link-underline text-fg" target="_blank" rel="noopener noreferrer">
                See my profile on GitHub
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
