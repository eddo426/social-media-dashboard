import React from "react";

const Header = ( {theme, setTheme, isDark} ) => {

  const handleClick = () => {
    setTheme( isDark ? 'dark' : 'light ')
  }

  return (
    <header className="bg-blue-50 dark:bg-gray-900 h-[235px] rounded-b-[20px] pt-8 px-6">
      <h1 className="text-gray-950 dark:text-white text-2xl font-bold mb-1">Social Media Dashboard</h1>
      <p className="text-gray-650 dark:text-gray-400 font-bold mb-6">Total Followers: 23,004</p>
      <hr className="border-gray-650 dark:border-gray-400 mb-[19px]"/>
      <div className="flex justify-between">
          <p className="text-gray-650 dark:text-gray-400 font-bold">Dark Mode</p>
          <label htmlFor="dark-mode" className="w-12 h-6 rounded-full cursor-pointer relative flex items-center">
            <input onClick={handleClick} id="dark-mode" type="checkbox" defaultChecked={ theme === 'dark' } className="peer sr-only"/>
            <div className="bg-gray-400 w-full h-full rounded-full peer-checked:bg-gradient-to-r from-toggle-start to-toggle-end absolute top-0 left-0"></div>
            <div className="bg-white w-[18px] h-[18px] rounded-full peer-checked:translate-x-[24px] peer-checked:bg-navy-950 transition-all relative z-10 ml-[3px]"></div>
          </label>
      </div>
    </header>
  );
};

export default React.memo(Header);

