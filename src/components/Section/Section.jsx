export const Section = ({ sessionTitle, resumeItems }) => {
  const renderList = list => {
    return (
      <ul className="list-none mt-2 text-gray-600 dark:text-gray-300">
        {list.map((list, index) => (
          <li className="list-none before:content-['-\00a0'] before:text-lg" key={index}>
            {list.item}
          </li>
        ))}
      </ul>
    );
  };
  return (
    <>
      <div className="mt-9">
        <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold">{sessionTitle}</p>
        {resumeItems.map((item, index) => (
          <div key={index}>
            <div className="mb-6">
              <a
                href={item.link}
                target="_blank"
                className={`${item.link && 'underline'} text-gray-800 dark:text-white font-semibold`}
              >
                {item.title}
              </a>
              {item.subtitle && (
                <p className="text-gray-600 dark:text-gray-300 text-sm">{item.subtitle}</p>
              )}
              {item.date && <p className="text-gray-600 dark:text-gray-300 text-sm">{item.date}</p>}
              <p className="text-gray-500 dark:text-gray-300 text-[12px]">{item.location}</p>
              {item.list && renderList(item.list)}
              {item.description && (
                <p className="mt-2 text-gray-600 dark:text-gray-300">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
