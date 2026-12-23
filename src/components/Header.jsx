import Button from "./Button";

const Header = () => {
  return (
    <nav className="bg-transparent py-6 md:py-9 absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between gap-6 items-center">
          <div>
            <a href="#" className="inline-flex items-center">
              <img src="/logo.svg" alt="Logo" className="h-8 md:h-10 w-auto" />
            </a>
          </div>

          <div className="flex items-center justify-end gap-6 lg:gap-14">
            <ul className="hidden md:flex items-center gap-8 lg:gap-12">
              <li>
                <a className="font-lato text-white text-[18px] after" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="font-lato text-white text-[18px] after" href="#about">
                  About Us
                </a>
              </li>
              <li>
                <a className="font-lato text-white text-[18px]" href="#offers">
                  Planters
                </a>
              </li>
              <li>
                <a className="font-lato text-white text-[18px]" href="#contact">
                  Contact
                </a>
              </li>
            </ul>

            <Button
              className="px-6 md:px-10"
              TagName="a"
              href="#"
              target="_blank"
              rel="noopener noreferrer"
            >
              Call Us
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;