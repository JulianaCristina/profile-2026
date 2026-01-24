import profile from '../../assets/profile.jpg';
export const Avatar = () => {
  return (
    <div>
      <img
        className="h-20 w-30 rounded-[100%] object-cover object-top sm:h-30 sm:w-40 "
        src={profile}
        alt="User Avatar"
      />
    </div>
  );
};
