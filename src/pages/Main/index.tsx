import Image from "next/image";
import Typography from "../../components/Typography";
import useDesktopMediaQuery from "../../hooks/useDesktopMediaQuery";

const MainTitle = () => {
  const isDesktop = useDesktopMediaQuery();
  return (
    <div
      style={{
        height: "75vh",
        width: "100%",
        backgroundImage: `url("./images/background/ocean.webp")`,
      }}
    >
      {isDesktop ? (
        <div className="flex gap-5 absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 -mt-20 items-center">
          <Image
            src={"/images/logo/ancla.png"}
            width={150}
            height={150}
            alt={""}
          />
          <Title />
        </div>
      ) : (
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 -mt-20 items-center">
          <Title />
        </div>
      )}
    </div>
  );
};

const Title = () => {
  return (
    <div className="text-center">
      <Typography variant="h1" weight={700} className={"text-dark-700"}>
        {"SALVAMENTO Y BUCEO"}
      </Typography>
      <Typography variant="hero" weight={700} className={"text-dark-700"}>
        {"CANAL Y CANAL SRL"}
      </Typography>
    </div>
  );
};

export default MainTitle;
