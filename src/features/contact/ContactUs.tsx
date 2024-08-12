import { BsAlarm } from "react-icons/bs";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import Typography from "../../components/Typography";

const ContactUs = () => {
  const linkGoogleMaps =
    "https://www.google.com/maps/place/Av.+de+los+Pescadores+772,+Mar+del+Plata,+Provincia+de+Buenos+Aires/@-38.047712,-57.5437741,17z/data=!3m1!4b1!4m5!3m4!1s0x9584dde87c3efec5:0x28f82d792ba524a5!8m2!3d-38.0477162!4d-57.5415854?hl=en";

  return (
    <div>
      <div className="flex items-center p-3 text-start">
        <a href={linkGoogleMaps} target="blank">
          <div className="p-3 bg-white rounded-full text-red hover:bg-red hover:text-white ">
            <FiMapPin size={35} />
          </div>
        </a>
        <div>
          <Typography variant="lg" className="flex ml-3 font-bold">
            Dirección
          </Typography>
          <Typography variant="base" className="flex ml-3 text-start">
            Av. de los Pescadores 772
          </Typography>
        </div>
      </div>
      <div className="flex items-center p-3 text-center">
        <div className="p-3 bg-white rounded-full text-blue hover:bg-blue hover:text-white">
          <BsAlarm size={35} />
        </div>
        <div>
          <Typography variant="lg" className="flex ml-3 font-bold text-start">
            Horario de atención
          </Typography>
          <Typography variant="base" className="flex ml-3">
            8:00 - 18:00
          </Typography>
        </div>
      </div>
      <div className="flex items-center p-3 text-center">
        <a href="https://wa.me/542235066941" target="blank">
          <div className="p-3 bg-white rounded-full text-green hover:bg-green hover:text-white">
            <FaWhatsapp size={35} />
          </div>
        </a>
        <div>
          <Typography variant="lg" className="flex ml-3 font-bold text-start">
            Comunicate
          </Typography>
          <Typography variant="base" className="flex ml-3 text-start">
            +54 2235066941
          </Typography>
        </div>
      </div>

      <div className="flex items-center p-3 text-center">
        <a href="https://www.instagram.com/cyc.salvamentoybuceo/" target="blank">
          <div className="p-3 bg-white rounded-full text-orange hover:text-white insta-icon">
            <FaInstagram size={35} />
          </div>
        </a>
        <div>
          <Typography variant="lg" className="flex ml-3 font-bold text-start">
            Instagram
          </Typography>
          <Typography variant="base" className="flex ml-3 text-start">
            cyc.salvamentoybuceo
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
