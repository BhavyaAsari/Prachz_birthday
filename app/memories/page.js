
import StarBackground from "../../components/StarBg";
import MemoryGallery from "../../components/MemoryGallery";
import { getMemories } from "../../lib/getMemories";

export default function MemoriesPage() {

    const memories = getMemories();

  console.log("Detected memories:", memories);
  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarBackground />
      <MemoryGallery memories={memories} />
    </main>
  );
}


