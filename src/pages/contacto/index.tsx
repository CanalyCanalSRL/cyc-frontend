import Typography from "../../components/Typography";
import FormContact from "../../features/contact/FormContact";
import HomeContainer from "../../features/home/components/HomeContainer";

const Contacto = () => {
  return (
    <HomeContainer>
      <Typography variant="h1" className="mt-5 flex justify-center font-bold">
        CONTACTO
      </Typography>
      <FormContact />
    </HomeContainer>
  );
};

export default Contacto;
