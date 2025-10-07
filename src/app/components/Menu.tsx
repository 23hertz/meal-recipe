const Menu = () => {
  return (
    <div className="px-32 py-16">
      <section className="flex space-x-4">
        <div className="w-[317px] flex flex-row justify-around">
          <span className="text-[20px] pt-1 opacity-100">Sort by:</span>
          <form action="">
            <select className="appearance-none w-[236px] text-[18px] text-gray-400 border border-gray-300 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-[20px] focus:outline-none focus:shadow-outline">
              <option value="option1">Newest</option>
              <option value="option2">Oldest</option>
            </select>
          </form>
        </div>
        <div className="w-[317px] flex flex-row justify-around">
          <span className="text-[20px] pt-1 opacity-100">Show:</span>
          <form action="">
            <select className="appearance-none w-[236px] text-[18px] text-gray-400 border border-gray-300 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-[20px] focus:outline-none focus:shadow-outline">
              <option value="">Default</option>
              <option value="option2">Oldest</option>
            </select>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Menu;
