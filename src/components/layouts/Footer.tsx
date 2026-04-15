import { Link } from 'react-router-dom';

const footerLinks = {
  Browse: ['All Products', 'Templates', 'Ebooks', 'Courses', 'Fonts'],
  Platform: ['All-Access Pass', 'Become an author', 'Affiliate program', 'Terms & Licensing'],
  'Customer service': ['FAQ', 'Orders', 'Payments', 'Refunds'],
  'Contact us': ['About us', 'Company', 'Careers'],
};

const socials = [
  { icon: '/assets/images/logos/dribbble.svg', alt: 'Dribbble' },
  { icon: '/assets/images/logos/facebook.svg', alt: 'Facebook' },
  { icon: '/assets/images/logos/apple.svg', alt: 'Apple' },
  { icon: '/assets/images/logos/figma.svg', alt: 'Figma' },
];

export default function Footer() {
  return (
    <footer className="bg-[#181818] py-[34px]">
      <div className="container max-w-[1130px] mx-auto flex flex-col gap-[66px]">
        <div className="flex justify-between">
          {/* Brand + social */}
          <div className="flex flex-col justify-between">
            <div className="flex shrink-0">
              <img src="/assets/images/logos/logo.svg" alt="Belibang" />
            </div>
            <div className="flex flex-col gap-[10px]">
              <p className="font-semibold text-sm">Connect with us</p>
              <div className="flex items-center gap-5">
                {socials.map((s) => (
                  <a
                    key={s.alt}
                    href="#"
                    className="w-9 h-9 flex shrink-0 rounded-full border border-[#595959] items-center justify-center"
                  >
                    <img src={s.icon} className="w-6 h-6" alt={s.alt} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="flex gap-[72px]">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className="flex flex-col gap-8">
                <p className="font-semibold text-sm">{heading}</p>
                <div className="flex flex-col gap-[18px]">
                  {links.map((link) => (
                    <Link key={link} to="#" className="text-belibang-grey font-semibold text-xs hover:text-white transition-colors">
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[10px] text-[#595959]">© 2024, Belibang LLC.</p>
      </div>
    </footer>
  );
}
