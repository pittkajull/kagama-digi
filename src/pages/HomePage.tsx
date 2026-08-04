import { GatheringMoments } from '@/pages/home/GatheringMoments';
import { InvitationMoments } from '@/pages/home/InvitationMoments';
import { MovementMoments } from '@/pages/home/MovementMoments';
import { OpeningMoment } from '@/pages/home/OpeningMoment';

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-surface-paper text-ink">
      <OpeningMoment />
      <GatheringMoments />
      <MovementMoments />
      <InvitationMoments />
    </div>
  );
}
