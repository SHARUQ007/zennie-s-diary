import { progressData } from "@/data/progressData";
import HomeView from "@/components/pages/HomeView";

export default function HomePage() {
  return <HomeView data={progressData} />;
}
