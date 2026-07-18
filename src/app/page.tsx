import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";
import { LeaderboardErrorBoundary } from "@/components/leaderboard/error-boundary";
import { WelcomeModal } from "@/components/leaderboard/welcome-modal";

export default function HomePage() {
  return (
    <LeaderboardErrorBoundary>
      <LeaderboardView />
      <WelcomeModal />
    </LeaderboardErrorBoundary>
  );
}
