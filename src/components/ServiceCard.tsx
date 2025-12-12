import React from "react";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  description: string;
  imageSrc: string;
  isPrimary?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  imageSrc,
  isPrimary = true,
}) => {
  const titleSize = isPrimary ? "text-base" : "text-lg md:text-xl";
  const descriptionSize = isPrimary ? "text-xs" : "text-sm";

  return (
    <div
      className={`p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 h-full flex flex-col border border-gray-100`}
    >
      <div
        className={`flex-shrink-0 mb-4 ${
          isPrimary ? "h-32" : "h-40"
        } flex items-center justify-center rounded-md overflow-hidden w-full`}
      >
        <Image
          src={imageSrc}
          alt={title}
          width={isPrimary ? 360 : 400} 
          height={isPrimary ? 160 : 200} 
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>
      <h3 className={`font-bold text-[#012A38] text-[20px] leading-snug ${titleSize}`}>
        {title}
      </h3>
      <p className={`text-[#4B5563] font-[16px]  flex-grow ${descriptionSize}`}>
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;