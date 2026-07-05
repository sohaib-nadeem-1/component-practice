import "./Navbar.css";

export const Navbar = () => {
  return (
    <>
      <div className="main-div">
        <div className="leftSide">ReactProject</div>
        <div className="rightSide">
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Contact</a>
          <a href="">Health</a>
        </div>
      </div>
    </>
  );
};
