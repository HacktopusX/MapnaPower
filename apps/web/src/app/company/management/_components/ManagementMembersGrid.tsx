import Image from "next/image";

import { MapnaLogo } from "@mapna/ui";

import { BOARD_MEMBERS, memberImageUrl } from "@/lib/managementContent";

export function ManagementMembersGrid() {
  return (
    <section className="management-panel" aria-labelledby="board-members-title">
      <div className="container-content">
        <div className="management-panel-head">
          <div className="about-section-title">
            <h2
              id="board-members-title"
              className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold uppercase tracking-tight text-text-primary"
            >
              Board Members
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>
        </div>

        <div className="management-panel-grid">
          {BOARD_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              className="management-panel-column"
              aria-labelledby={`board-member-${member.id}`}
            >
              <div className="management-panel-portrait">
                <Image
                  src={memberImageUrl(member.imageSeed)}
                  alt=""
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 55vw, (max-width: 1024px) 28vw, 9.5rem"
                  priority={index < 2}
                />
              </div>

              <div className="management-panel-copy">
                <h3
                  id={`board-member-${member.id}`}
                  className="management-panel-name font-display font-extrabold uppercase tracking-tight"
                >
                  {member.name}
                </h3>
                <p className="management-panel-role">{member.role}</p>
                <p className="management-panel-bio">&ldquo;{member.bio}&rdquo;</p>
                <div className="management-panel-mark" aria-hidden="true">
                  <MapnaLogo className="!h-6 w-auto brightness-0 invert opacity-50 md:!h-7" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
