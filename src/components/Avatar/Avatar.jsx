import profile from '../../assets/profile.jpg';
export const Avatar = () => {
  return (
    <div>
      <img
        className="h-16 w-24 rounded-[100%] object-cover object-top sm:h-28 sm:w-40 "
        src={profile}
        alt="User Avatar"
      />
    </div>
  );
};
