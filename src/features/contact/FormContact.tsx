import emailjs from "emailjs-com";
import { useEffect, useState } from "react";
import Alert from "../../components/Alert";
import Button from "../../components/Button";
import Map from "../../components/Map";
import Search from "../../components/Search";
import ContactUs from "./ContactUs";

export default function FormContact() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [submitted, setSubmitted] = useState(true);
  const [error, setError] = useState(false);

  const onNameChange = async (term: string) => setName(term);
  const onEmailChange = async (term: string) => setEmail(term);
  const onSubjectChange = async (term: string) => setSubject(term);
  const onMessageChange = async (term: string) => setMessage(term);

  const onSubmit = () => {

    const serviceID = "service_ekpnlb7";
    const publicKeyEmailJs = "_2NlniyS6zZoNK_s6";

    setSubmitted(false);
    setError(false);
    emailjs
      .send(
        serviceID,
        "template_tri1mlm",
        {
          name: name,
          message: message,
          subject: subject,
          email: email,
        },
        publicKeyEmailJs
      )
      .then(() => {
        setSubmitted(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      })
      .catch(() => setError(true));
  };

  setTimeout(() => {
    if (submitted) setSubmitted(false)
  }, 3000)

  return (
    <>
      <div className="flex justify-center text-black">
        <div className="grid grid-cols-1 p-5 rounded place-items-center lg:w-1/2 md:w-2/3 sm:w-full personal-animation">
          {submitted && (
            <Alert
              type="success"
              showIcon={true}
              dismissable={false}
              message={`Consuta enviada correctamente, nos comunicaremos en breve`}
            />
          )}
          <div className="flex flex-col items-center w-full gap-4 m-auto mt-3 sm:flex-row">
            <Search
              term={name}
              search={onNameChange}
              placeholder={`Nombre Completo`}
              id={"name"}
            />
          </div>
          <div className="flex flex-col items-center w-full gap-4 m-auto mt-3 sm:flex-row">
            <input
              className={
                "text-baseline w-full py-3 pl-4 pr-14 rounded focus:outline-none focus:ring focus:ring-blue"
              }
              type="email"
              placeholder={"Email"}
              onChange={(e) => onEmailChange(e.target.value)}
              id={"email"}
              value={email}
            />
          </div>
          <div className="flex flex-col items-center w-full gap-4 m-auto mt-3 sm:flex-row">
            <Search
              term={subject}
              search={onSubjectChange}
              placeholder={`Asunto`}
              id={"subject"}
            />
          </div>
          <div className="flex flex-col items-center w-full gap-4 m-auto mt-3 sm:flex-row">
            <textarea
              className="w-full py-3 pl-4 rounded text-baseline pr-14 focus:outline-none focus:ring focus:ring-blue"
              id={"message"}
              name="message"
              placeholder="Mensaje"
              value={message}
              onChange={(e) => onMessageChange(e.target.value)}
            ></textarea>
          </div>

          {error && (
            <Alert
              type="error"
              className="mt-3 text-high-emphesis"
              showIcon={true}
              dismissable={false}
              message={`Ocurrio un error, por favor verifique los campos e intente nuevamente`}
            />
          )}

          <div className="mt-5">
            <Button
              disabled={!name || !email || !subject || !message}
              onClick={onSubmit}
              id="contact-button"
              type="submit"
              variant="filled"
              color="blue"
              className="font-bold text-high-emphesis  w-64 col-span-1 p-px rounded"
            >
              {`Enviar`}
            </Button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-around mt-5 text-center">
        <ContactUs />
        <div className="xl:inline map:hidden">
          <Map />
        </div>
      </div>
    </>
  );
}
