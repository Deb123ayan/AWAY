export const InfoStrip = ({ text }: { text: string }) => {
  // Repeat the text multiple times for seamless loop
  const repeatedText = Array(4).fill(text).join(" >> ") + " >> ";

  return (
    <div className="w-full bg-accent text-accent-foreground py-6 overflow-hidden">
      <div className="relative whitespace-nowrap flex select-none">
        <div className="animate-scroll inline-block text-2xl md:text-4xl font-black tracking-widest uppercase italic">
          {repeatedText}
        </div>
        <div className="animate-scroll inline-block text-2xl md:text-4xl font-black tracking-widest uppercase italic">
          {repeatedText}
        </div>
      </div>
    </div>
  );
};
