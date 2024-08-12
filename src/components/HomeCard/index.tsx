interface PageProps {
  src: string;
  title: string;
  description?: string;
}

const HomeCard = ({ src, title, description }: PageProps) => {
  return (
    <div className="group h-64 w-64 [perspective:1000px] cursor-pointer rounded-box md:w-72 md:h-72 lg:w-80 lg:h-80 2xl:w-96 2xl:h-96">
      <div className="relative h-full w-full rounded-xl shadow-xl  transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0">
          <img
            className="h-full w-full rounded-xl object-cover shadow-xl shadow-black/40"
            src={src}
            alt=""
          />
        </div>
        <div className="absolute inset-0 h-full w-full rounded-xl bg-black/80 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div className="flex min-h-full flex-col items-center justify-center">
            <h1 className="text-3xl font-bold tracking-wider">{title}</h1>
            {description && <p className="text-base tracking-widest mt-5">{description}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCard;
