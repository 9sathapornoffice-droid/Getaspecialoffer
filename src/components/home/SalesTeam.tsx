import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  Badge,
  ButtonLink,
  Container,
  MotionReveal,
  SectionHeader,
} from "@/components/ui";
import { teamData } from "@/lib/data";

export function SalesTeam() {
  return (
    <section
      aria-label="ทีมที่ปรึกษาการขาย อีซูซุ ตั้งเซียฮวด"
      className="bg-surface-canvas py-16 lg:py-24 border-b border-line-subtle"
    >
      <Container>
        <SectionHeader
          title="ทีมที่ปรึกษาการขาย"
          description="พูดคุยกับทีมที่ปรึกษาการขายประจำสาขาของเราได้โดยตรง ทั้งสอบถามรุ่นรถ วางแผนไฟแนนซ์ และนัดทดลองขับ"
          action={
            <ButtonLink href="/contact" variant="secondary" size="md">
              ติดต่อโชว์รูมทั้งหมด
            </ButtonLink>
          }
        />

        {/* Horizontal snap scroll on small mobile, crisp 4-col grid on desktop */}
        <div className="mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 sm:pb-0">
          {teamData.map((member, idx) => (
            <MotionReveal
              key={member.id}
              delay={idx * 0.06}
              className="w-[82vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <article className="h-full rounded-2xl border border-line-subtle bg-surface-white shadow-card overflow-hidden flex flex-col">
                {/* Portrait */}
                <div className="relative aspect-[4/3] bg-brand-navy-surface overflow-hidden">
                  <img
                    src={member.photo}
                    alt={`${member.nameTh} (${member.nicknameTh})`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3">
                    <Badge variant="navy">
                      <MapPin className="w-3 h-3" strokeWidth={1.75} />
                      {member.branchNameTh}
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-ink-primary leading-snug">
                        {member.nameTh}{" "}
                        <span className="text-sm font-medium text-ink-secondary">
                          ({member.nicknameTh})
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-brand-navy">
                        {member.roleTh} • ประสบการณ์{" "}
                        <span className="tabular-price">
                          {member.experienceYears}
                        </span>{" "}
                        ปี
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {member.specialtyTh}
                    </p>
                  </div>

                  {/* Direct Contact Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-line-subtle">
                    <ButtonLink
                      href={member.phoneHref}
                      variant="secondary"
                      size="sm"
                      aria-label={`โทรหา ${member.nameTh} เบอร์ ${member.phone}`}
                    >
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
                      โทรเลย
                    </ButtonLink>
                    <ButtonLink
                      href={member.lineUrl}
                      external
                      variant="line"
                      size="sm"
                      aria-label={`แชท LINE กับ ${member.nameTh}`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      LINE
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
