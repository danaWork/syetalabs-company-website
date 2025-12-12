import React from "react";

interface GoalCardProps {
  title: string;
  description: string;
  className?: string;
}

const GoalCard: React.FC<GoalCardProps> = ({
  title,
  description = "",
  className,
}) => {
  const descriptionParts = description.split(/\. /); 
  const renderedDescription = descriptionParts.map((part, index) => {
    const sentence = index < descriptionParts.length - 1 ? part + "." : part;
    const isFirstPart = index === 0;

    if (isFirstPart && descriptionParts.length > 1) {
      return (
        <span key={index} className="block mb-2">
          {sentence}
        </span>
      );
    } else {
      return (
        <React.Fragment key={index}>
          {sentence}
        </React.Fragment>
      );
    }
  });

  return (
    <div
      className={`${className} p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 h-full flex flex-col bg-[#F9FAFB] border border-gray-100`}
    >
      <h3 className="text-[16px] font-bold text-[#012A38] mb-3 leading-snug">
        {title}
      </h3>
      <p className="text-[16px] text-[#374151] font-normal flex-grow">
        {renderedDescription}
      </p>
    </div>
  );
};

export default GoalCard;
