import ActivateVoiceRecognition from "./global/ActivateVoiceRecognition";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <h1 className="text-2xl font-bold uppercase mb-2">
          Hands-free Knitting Row Tracker
        </h1>
        <ActivateVoiceRecognition />
      </main>
    </div>
  );
}
