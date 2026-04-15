import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { icon: '/assets/images/icons/cart.svg', label: 'All Products', sub: 'Everything in One Place', wide: true },
  { icon: '/assets/images/icons/laptop.svg', label: 'Templates', sub: 'Designs Made Easy' },
  { icon: '/assets/images/icons/hat.svg', label: 'Courses', sub: 'Expand Your Skills' },
  { icon: '/assets/images/icons/book.svg', label: 'Ebooks', sub: 'Read and Learn' },
  { icon: '/assets/images/icons/pen.svg', label: 'Fonts', sub: 'Typography Selection' },
];

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        buttonRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <nav className="w-full fixed top-0 bg-[#00000010] backdrop-blur-lg z-10">
      <div className="container max-w-[1130px] mx-auto flex items-center justify-between h-[74px]">
        {/* Left */}
        <div className="flex items-center gap-[26px]">
          <Link to="/" className="flex w-[154px] shrink-0 items-center">
            <img src="/assets/images/logos/logo.svg" alt="Belibang" />
          </Link>

          <ul className="flex gap-6 items-center">
            <li className="text-belibang-grey hover:text-belibang-light-grey transition-all duration-300">
              <Link to="/">Home</Link>
            </li>

            {/* Categories dropdown */}
            <li className="text-belibang-grey hover:text-belibang-light-grey transition-all duration-300 relative">
              <button
                ref={buttonRef}
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1 focus:text-belibang-light-grey"
              >
                <span>Categories</span>
                <img src="/assets/images/icons/arrow-down.svg" alt="" />
              </button>

              {dropdownOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute top-[52px] grid grid-cols-2 p-4 gap-[10px] w-[526px] rounded-[20px] bg-[#1E1E1E] border border-[#414141] z-10"
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.label}
                      to="#"
                      onClick={() => setDropdownOpen(false)}
                      className={`flex justify-between items-center rounded-2xl p-[12px_16px] border border-[#414141] hover:bg-[#2A2A2A] transition-all duration-300 ${cat.wide ? 'col-span-2' : ''}`}
                    >
                      <div className="flex items-center">
                        <div className="w-[58px] h-[58px] flex shrink-0 items-center">
                          <img src={cat.icon} alt="" />
                        </div>
                        <div className="flex flex-col">
                          <p className="font-bold text-sm text-white">{cat.label}</p>
                          <p className="text-xs text-belibang-grey">{cat.sub}</p>
                        </div>
                      </div>
                      {cat.wide && (
                        <div className="w-6 h-6 flex shrink-0">
                          <img src="/assets/images/icons/crown.svg" alt="" />
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {['Stories', 'Benefits', 'About'].map((item) => (
              <li key={item} className="text-belibang-grey hover:text-belibang-light-grey transition-all duration-300">
                <Link to="#">{item}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right */}
        <div className="flex gap-6 items-center">
          <Link to="/login" className="text-belibang-grey hover:text-belibang-light-grey transition-all duration-300">
            Log in
          </Link>
          <Link
            to="/signup"
            className="p-[8px_16px] rounded-[12px] text-belibang-grey border border-belibang-dark-grey hover:bg-[#2A2A2A] hover:text-white transition-all duration-300"
          >
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  );
}
