import PodiumBadge from "~/components/podium-badge";
import SanityImage from "~/components/sanity-image";
import placeholderImg from "~/assets/images/winner-placeholder.svg";
import { resolveAssetSrc } from "~/lib/assets";

interface PodiumCardProps {
  /** The raft photo from Sanity. Winners without one show a generic
      illustration instead, so the podium never has a hole in it. */
  image?: unknown;
  podium: 1 | 2 | 3;
  title: string;
}

const placeholderSrc = resolveAssetSrc(placeholderImg);

const imageStyle = {
  height: "100%",
  width: "100%",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  borderRadius: 2,
  maxHeight: "100%",
  maxWidth: "100%"
} as const;

/* Paper carries its own ink, whatever ground the podium is standing on. */
const PodiumCard = ({ image, podium, title }: PodiumCardProps) => (
  <div className="relative p-[4%] pb-[8%] rounded-[4px] bg-paper text-ink shadow-card-hard transition-[transform,box-shadow] duration-[600ms] ease-[cubic-bezier(0.165,0.84,0.44,1)] flex">
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        marginTop: "-10%",
        zIndex: 99,
        left: 0
      }}
    >
      <PodiumBadge className="h-[inherit] w-1/4" podium={podium} />
    </div>
    <div className="flex w-full flex-col gap-2">
      {image ? (
        <SanityImage
          alt={title}
          height={800}
          image={image}
          width={800}
          style={imageStyle}
        />
      ) : (
        <img
          alt=""
          height={800}
          loading="lazy"
          src={placeholderSrc}
          style={imageStyle}
          width={800}
        />
      )}
      <h3 className="font-display uppercase text-xl md:text-2xl text-center">
        {title}
      </h3>
    </div>
  </div>
);

export default PodiumCard;
