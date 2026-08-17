export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-cyan-glow/10 blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 -right-20 h-[28rem] w-[28rem] rounded-full bg-violet-glow/10 blur-[120px] animate-float"
        style={{ animationDelay: '-3s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-cyan-glow/5 blur-[100px] animate-float"
        style={{ animationDelay: '-1.5s' }}
      />
    </div>
  )
}
