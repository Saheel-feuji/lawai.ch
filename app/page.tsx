import { HomeView } from "@/components/home/home-view";
import { homeProps, photoAlt } from "@/content/load";

export default function HomePage() {
  return <HomeView {...homeProps} photoAlt={photoAlt} />;
}
