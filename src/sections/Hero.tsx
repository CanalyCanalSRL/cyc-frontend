import { Typography } from "../components/Typography";
import { useDesktopMediaQuery } from "../hooks/useDesktopMediaQuery";

const Hero = () => {
  const isDesktop = useDesktopMediaQuery();

  return (
    <div
      className="relative w-full min-h-[70vh] md:min-h-[85vh]"
      style={{
        backgroundImage: `url("/images/background/ocean.webp")`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      <div className="absolute inset-0 bg-bg/35 z-1" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 z-2 bg-linear-to-b from-transparent via-bg/40 to-bg" />

      {isDesktop ? (
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 flex flex-col items-start gap-4 px-6 md:px-10 lg:px-16 max-w-5xl mx-auto">
          <Typography
            variant="h1"
            className="text-white font-bold drop-shadow-md text-3xl"
          >
            Salvamento y Buceo
          </Typography>

          <Typography
            variant="h2"
            className="text-white font-semibold drop-shadow-md text-5xl"
          >
            Canal y Canal SRL
          </Typography>

          <p className="text-white/90 leading-relaxed mt-3 max-w-2xl">
            Especialistas en trabajos subacuáticos, salvamento y operaciones en
            puerto.
          </p>
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center gap-3 px-4 pt-16 text-center min-h-[70vh]">
          <Typography
            variant="h2"
            className="text-white font-bold drop-shadow-md text-xl"
          >
            Salvamento y Buceo
          </Typography>

          <Typography
            variant="h1"
            className="text-white font-semibold drop-shadow-md text-3xl"
          >
            Canal y Canal SRL
          </Typography>

          <p className="text-white/90 leading-relaxed mt-3 max-w-sm">
            Especialistas en trabajos subacuáticos, salvamento y operaciones en
            puerto.
          </p>
        </div>
      )}
    </div>
  );
};

export default Hero;
