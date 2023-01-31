import Typography from "../../../components/Typography";
import WORKS from "../../../constants/works.json";
import HomeContainer from "../../../features/home/components/HomeContainer";
import WorkCard from "../../../features/works/WorkCard";

const NuestrosTrabajos = () => {
  return (
    <>
      <HomeContainer>
        <Typography
          variant="h1"
          className="text-white flex justify-center mb-10 font-bold"
        >
          ALGUNOS DE NUESTROS TRABAJOS
        </Typography>
      </HomeContainer>
      <div className="flex justify-center">
        <div className="flex flex-row items-center mx-auto space-x-6 personal-animation px-10">
          <div className="grid grid-cols-1 gap-5 mt-5  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <>
              {WORKS.map((work) => (
                <WorkCard work={work} key={work.id} />
              ))}
            </>
          </div>
        </div>
      </div>
    </>
  );
};

export default NuestrosTrabajos;
