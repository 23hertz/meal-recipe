import MenuList from "./MenuList";
import Aside from "./Aside";
const MainContent = () => {
  return (
    <div className="flex flex-row justify-between px-30">
      <MenuList />
      <Aside />
    </div>
  );
};

export default MainContent;
