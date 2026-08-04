import { GatheringMoments } from '@/pages/home/GatheringMoments';
import { InvitationMoments } from '@/pages/home/InvitationMoments';
import { MovementMoments } from '@/pages/home/MovementMoments';
import { OpeningMoment } from '@/pages/home/OpeningMoment';
import { ChapterRail } from '@/pages/home/ChapterRail';

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-surface-paper text-ink">
      <ChapterRail />
      <OpeningMoment />
      <GatheringMoments />
      <MovementMoments />
      <InvitationMoments />
    </div>
  );
}
