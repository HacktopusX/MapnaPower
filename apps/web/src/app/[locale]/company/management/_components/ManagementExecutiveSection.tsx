import { EXECUTIVE_BOARD, WORKING_GROUP } from "@/lib/content/company/management";

function ExecutiveList({
  members,
}: {
  members: typeof EXECUTIVE_BOARD.members;
}) {
  return (
    <ul className="space-y-6">
      {members.map((member) => (
        <li
          key={member.name}
          className="border-b border-bg-dark/8 pb-6 last:border-b-0 last:pb-0"
        >
          <p className="font-display text-sm font-bold uppercase tracking-tight text-bg-dark">
            {member.name}
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-accent">
            {member.role}
          </p>
          <p className="mt-2 text-[14px] leading-[1.7] text-text-muted">{member.focus}</p>
        </li>
      ))}
    </ul>
  );
}

function WorkingGroupList({
  groups,
}: {
  groups: typeof WORKING_GROUP.groups;
}) {
  return (
    <ul className="about-honors-list space-y-6">
      {groups.map((group) => (
        <li key={group.name}>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.08em] text-bg-dark">
            {group.name}
          </p>
          <p className="text-[15px] leading-[1.75] text-text-muted">{group.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function ManagementExecutiveSection() {
  return (
    <section
      className="about-section bg-white pb-20 pt-4 md:pb-28"
      aria-labelledby="executive-board-title"
    >
      <div className="container-content">
        <div className="awards-academic-divider mb-12" aria-hidden="true" />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2
              id="executive-board-title"
              className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-accent"
            >
              {EXECUTIVE_BOARD.title}
            </h2>
            <p className="mb-8 max-w-xl text-[15px] leading-[1.85] text-text-muted">
              {EXECUTIVE_BOARD.intro}
            </p>
            <ExecutiveList members={EXECUTIVE_BOARD.members} />
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-accent">
              {WORKING_GROUP.title}
            </h2>
            <p className="mb-8 max-w-xl text-[15px] leading-[1.85] text-text-muted">
              {WORKING_GROUP.intro}
            </p>
            <WorkingGroupList groups={WORKING_GROUP.groups} />
          </div>
        </div>
      </div>
    </section>
  );
}
