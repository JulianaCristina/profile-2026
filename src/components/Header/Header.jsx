import { Avatar } from '../Avatar/Avatar.jsx';
import { useRef, useState } from 'react';
export const Header = ({ name, jobTitle }) => {
  const htmlRef = useRef(document.documentElement);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleClick = () => {
    htmlRef.current.classList.toggle('dark');
    setIsDarkMode(!isDarkMode);
  };
  return (
    <div className="flex justify-star items-center max-w-[600px] w-full">
      <Avatar />
      <div className="flex flex-col ml-4 align-text-left w-full">
        <p className="text-[20px] text-gray-800 dark:text-white">{name}</p>
        <p className="text-gray-600 dark:text-white">{jobTitle}</p>
        <div className="flex gap-2 mt-1 justify-start items-center space-x-2 ">
          <a
            href="https://www.linkedin.com/in/juliana-goncalves8/"
            target="_blank"
            className="text-gray-600 dark:text-white text-[12px]  p-0.5 align-middle"
          >
            Linkedin
            <span className=" ml-1 material-symbols-outlined text-sm! align-middle">
              open_in_new
            </span>
          </a>
        </div>
      </div>
      <button
        className="border-solid border-gray-950 dark:border-gray-50 dark:text-white border-2 cursor-pointer rounded-full p-2 text-center flex justify-center content-center"
        onClick={handleClick}
      >
        {isDarkMode ? (
          <span className="material-symbols-outlined">light_mode</span>
        ) : (
          <span className="material-symbols-outlined">dark_mode</span>
        )}
      </button>
    </div>
  );
};
