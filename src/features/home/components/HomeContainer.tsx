import Container from "../../../components/Container";

export default function HomeContainer({ children }: { children }): JSX.Element {
  return (
    <Container id="home" maxWidth="full" className="grid grid-cols-6 gap-4">
      <div className="col-span-4 col-start-2 mt-5">{children}</div>
    </Container>
  );
}
