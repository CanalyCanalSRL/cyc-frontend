import Image from "next/image";
import Modal from "../../components/Modal";
import Typography from "../../components/Typography";
import { Work } from "../../features/works/entities/Work";
import { ApplicationModal } from "../../state/application/actions";
import {
  useModalOpen,
  useWorkImageModalToggle,
} from "../../state/application/hooks";
import {
  BsFillArrowRightCircleFill,
  BsFillArrowLeftCircleFill,
} from "react-icons/bs";
import { FiMapPin } from "react-icons/fi";
import { useState } from "react";

export interface PageProps {
  work?: Work;
  onClick?: () => void;
}

const WorkImageModal = ({ work, onClick }: PageProps) => {
  const workImageModalOpen = useModalOpen(ApplicationModal.WORKS);
  const toggleWorkImageModal = useWorkImageModalToggle();
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(work?.img.length - 1);
    }
  };

  const nextImage = () => {
    if (currentIndex < work?.img.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  if (!work) return <></>;

  return (
    <Modal
      isOpen={workImageModalOpen}
      onDismiss={toggleWorkImageModal}
      minHeight={0}
      maxHeight={220}
    >
      <div>
        <div className="flex items-center justify-evenly">
          {work.img?.length > 1 && <ArrowLeft onClick={prevImage} />}
          <Image
            className="rounded-lg"
            alt={""}
            src={work.img[currentIndex]}
            width={650}
            height={600}
          />
          {work.img?.length > 1 && <ArrowRight onClick={nextImage} />}
        </div>

        <Typography className="mt-3 text-center text-high-emphesis xs:text-sm sm:text-sm md:text-base lg:text-lg">
          {work.work}
        </Typography>

        <div className="flex items-center justify-center gap-1 mt-1 text-center text-high-emphesis xs:text-sm sm:text-sm md:text-base lg:text-base">
          <FiMapPin size={15} />
          <Typography variant="sm">{work.location}</Typography>
        </div>
      </div>
    </Modal>
  );
};

const ArrowLeft: React.FC<{
  onClick?: React.MouseEventHandler<HTMLElement>;
}> = ({ onClick }) => {
  return (
    <button onClick={onClick}>
      <BsFillArrowLeftCircleFill
        className="mr-5 text-white transition transform cursor-pointer hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none"
        size={35}
      />
    </button>
  );
};

const ArrowRight: React.FC<{
  onClick?: React.MouseEventHandler<HTMLElement>;
}> = ({ onClick }) => {
  return (
    <button onClick={onClick}>
      <BsFillArrowRightCircleFill
        className="m-5 text-white transition transform cursor-pointer hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none"
        size={35}
      />
    </button>
  );
};

export default WorkImageModal;
