import Cal from "@/components/Cal";
import DarkMod from "@/components/DarkMod";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Cal />
      <DarkMod />
    </div>
  );
}
