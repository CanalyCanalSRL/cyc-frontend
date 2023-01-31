import HomeCard from "../../components/HomeCard";
import Typography from "../../components/Typography";
import HomeContainer from "../../features/home/components/HomeContainer";

const Nosotros = () => {
  return (
    <>
      <HomeContainer>
        <Typography
          variant="h1"
          className="text-white flex justify-center mb-5 font-bold"
        >
          NOSOTROS
        </Typography>
      </HomeContainer>
      <div className="flex justify-center">
        <div className="flex flex-row items-center mx-auto space-x-6 personal-animation px-10">
          <div className="grid grid-cols-1 gap-10 mt-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <HomeCard
              src={"/images/COMIENZOS-DE-JORGE-.webp"}
              title={"Fundación"}
              description={
                "La empresa Salvamento y Buceo Canal y Canal SRL inició sus actividades el día 02 de mayo de 2003."
              }
            />
            <HomeCard
              src={"/images/george.webp"}
              title={"Hector Jorge Canal"}
              description={
                "Socio gerente de la empresa mencionada. Perito Naval 45-B"
              }
            />
            <HomeCard
              src={"/images/camioneta.jpeg"}
              title={"Larga trayectoria en el puerto de Mar del Plata."}
            />
            <HomeCard
              src={"/images/george-sea.jpeg"}
              title={"En 1978 fundó la empresa Toledo y Canal SRL"}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Nosotros;
