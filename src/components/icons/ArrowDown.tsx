type IconProps = React.SVGProps<SVGSVGElement>;

export const ArrowDownIcon: React.FC<IconProps> = (props) => {
  return (
    <svg
      width="11"
      height="18"
      viewBox="0 0 11 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M5.19423 0.75L5.19423 16.75M9.63867 12.4423L5.19423 16.75L0.749782 12.4423"
        stroke="#3C388D"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
