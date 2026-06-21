import backgroundVideo from "../../images/backgroundVed1.mp4";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">

      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-black/60 to-cyan-900/20" />

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
        }}
      />

      <div className="blob violet" />
      <div className="blob cyan" />
      <div className="blob pink" />

      <style>{`
        @keyframes floatSoft {
          0%   { transform: translate3d(0,0,0) scale(1); }
          50%  { transform: translate3d(40px,-30px,0) scale(1.08); }
          100% { transform: translate3d(0,0,0) scale(1); }
        }

        .blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(110px);
          opacity: 0.45;
          mix-blend-mode: screen;
          animation: floatSoft 16s ease-in-out infinite;
        }

        .violet {
          width: 600px;
          height: 600px;
          top: 10%;
          right: 10%;
          background: radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%);
        }

        .cyan {
          width: 520px;
          height: 520px;
          bottom: 5%;
          left: 5%;
          background: radial-gradient(circle, rgba(34,211,238,0.25), transparent 70%);
          animation-duration: 20s;
          animation-direction: reverse;
        }

        .pink {
          width: 450px;
          height: 450px;
          top: 55%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, rgba(0, 0, 0, 0.18), transparent 1%);
          animation-duration: 22s;
        }
      `}</style>
    </div>
  );
}