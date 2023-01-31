import Image from "next/image";
import Typography from "../../../components/Typography";
import WHAT_WE_DO from "../../../constants/what-we-do.json";
import HomeContainer from "../../../features/home/components/HomeContainer";
import useDesktopMediaQuery from "../../../hooks/useDesktopMediaQuery";

const TrabajosQueHacemos = () => {
  const isDesktop = useDesktopMediaQuery();
  return (
    <div className="py-10">
      {!isDesktop ? (
        <HomeContainer>
          <TrabajosQueHacemosComponent isDesktop={isDesktop} />
        </HomeContainer>
      ) : (
        <>
          <TrabajosQueHacemosComponent isDesktop={isDesktop} />
        </>
      )}
    </div>
  );
};

const TrabajosQueHacemosComponent = ({ isDesktop }: { isDesktop: boolean }) => {
  return (
    <>
      <Typography
        variant="h1"
        className="text-blue flex justify-center mb-10 font-bold"
      >
        ¿ QUE TRABAJOS HACEMOS ?
      </Typography>

      <div className="flex justify-center">
        <div className="grid items-center grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3 personal-animation">
          {WHAT_WE_DO.map((each, index) => (
            <div
              key={index}
              className="p-2 text-black border-2 rounded-md shadow-lg border-blue bg-slate-50 hover:scale-110 hover:cursor-pointer"
            >
              <div className="flex items-center">
                {isDesktop && (
                  <Image
                    src="/images/ancla.svg"
                    alt=""
                    width={25}
                    height={25}
                  />
                )}
                <>{each.work}</>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TrabajosQueHacemos;
