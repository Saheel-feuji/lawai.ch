import { HomeView } from "@/components/home/home-view";
import { homeContent, photoAlt } from "@/content/load";

export default function HomePage() {
  return <HomeView content={homeContent} photoAlt={photoAlt} />;
}
