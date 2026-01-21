import { Avatar } from '../Avatar/Avatar.jsx';
export const Header = ({ name, jobTitle }) => {
  return (
    <div className="flex justify-star items-center max-w-[600px] w-full">
      <Avatar />
      <div className="flex flex-col ml-4 align-text-left w-full">
        <p className="text-[20px] text-gray-800 dark:text-white">{name}</p>
        <p className="text-gray-600 dark:text-white">{jobTitle}</p>
        <div className="flex gap-2 mt-1 justify-start items-center space-x-2">
          <a
            href="https://www.linkedin.com/in/juliana-goncalves8/"
            target="_blank"
            className="text-gray-600 text-[12px]  p-0.5 align-middle"
          >
            Linkedin
            <span className=" ml-1  material-symbols-outlined text-sm! align-middle">
              open_in_new
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};
