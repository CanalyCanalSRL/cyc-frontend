import Lottie from "lottie-react";
import { classNames } from "../../functions";
import loadingCircle from "./../../animation/loading-circle.json";

export default function Search({
  term,
  search,
  className,
  inputProps = {
    className:
      "text-baseline w-full py-3 pl-4 pr-14 rounded w-full focus:outline-none  rounded focus:ring focus:ring-blue",
  },
  placeholder,
  loading,
  id,
  ...rest
}: {
  term: string;
  search: (value: string) => void;
  inputProps?: any;
  className?: string;
  placeholder: string;
  id?: string;
  loading?: boolean;
}) {
  return (
    <div className={classNames("relative w-full rounded", className)} {...rest}>
      <input
        className={classNames(
          inputProps.className ||
            "text-baseline py-3 pl-4 pr-14 rounded w-full bg-transparent focus:outline-none"
        )}
        onChange={(e) => search(e.target.value)}
        value={term}
        id={id}
        placeholder={placeholder}
        {...inputProps}
      />
      {loading && (
        <div className="absolute inset-y-0 right-0 flex items-center w-16 py-8 pr-6 m-auto pointer-events-none">
          <Lottie animationData={loadingCircle} autoplay loop />
        </div>
      )}
    </div>
  );
}
