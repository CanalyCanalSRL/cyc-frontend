export default function Background({ title }: { title: string }) {
  return (
    <>
      <div className="relative flex items-center w-full py-3 md:h-[135px] border-1 bg-gradient-to-l from-blue border-dark-600 rounded-xl ">
        <div className="px-6 z-1 ">
          <div className="text-3xl font-bold text-high-emphesis">{title}</div>
          <div className="text-md text-high-emphesis">{`Salvamento y Buceo Canal y Canal SRL`}</div>
        </div>
      </div>
    </>
  );
}
