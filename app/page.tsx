

import NameAndPhoto from "./components/NameAndPhoto";
import Experience from "./components/Experience";
import GitHubCalendar from "./components/GitHubCalendar";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center container mx-auto">
      <NameAndPhoto />
      <Experience />
      <GitHubCalendar />
    </div>
  );
}
