import {Avatar} from '../Avatar/Avatar.jsx';
export const Header = ({name, jobTitle}) => {
  return (
    <div className='flex justify-star items-center w-[600px]'>
      <Avatar />
        <div className='flex flex-col ml-4 align-text-left'>
            <p className='text-[20px] text-gray-800 dark:text-white'>{name}</p>
            <p className='text-gray-600 dark:text-white'>{jobTitle}</p>
        </div>


    </div>
  );
}