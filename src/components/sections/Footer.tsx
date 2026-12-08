import Image from 'next/image';
import { Button } from '../ui/Button';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/#features' },
    { name: 'About Us', href: '/#interface' },
    { name: 'Benefits', href: '/#benefits' },
    { name: 'Testimonials', href: '/#testimonials' },
  ];

  const usefulLinks = [
    { name: 'Partner with Us', href: '/#contact' },
    { name: 'Become a Wholesaler', href: '/#contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms and Conditions', href: '/terms-and-conditions' },
    { name: 'Need Help?', href: '/#contact' },
  ];

  const socials = [
    {
      name: 'Facebook',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <g clipPath="url(#clip0_3215_30239)">
          <path d="M17.0703 0H2.92969C1.31437 0 0 1.31437 0 2.92969V17.0703C0 18.6856 1.31437 20 2.92969 20H8.82812V12.9297H6.48438V9.41406H8.82812V7.03125C8.82812 5.09262 10.4051 3.51562 12.3438 3.51562H15.8984V7.03125H12.3438V9.41406H15.8984L15.3125 12.9297H12.3438V20H17.0703C18.6856 20 20 18.6856 20 17.0703V2.92969C20 1.31437 18.6856 0 17.0703 0Z" fill="currentColor" />
        </g>
        <defs>
          <clipPath id="clip0_3215_30239">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>,
      href: 'https://www.facebook.com/prosharapp/'
    },
    {
      name: 'Instagram',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <g clipPath="url(#clip0_3215_30245)">
          <path d="M14.6875 3.55469H5.3125C4.34324 3.55469 3.55469 4.34328 3.55469 5.3125V14.6875C3.55469 15.6568 4.34328 16.4453 5.3125 16.4453H14.6875C15.6568 16.4453 16.4453 15.6567 16.4453 14.6875V5.3125C16.4453 4.34324 15.6567 3.55469 14.6875 3.55469ZM10 14.1016C7.73867 14.1016 5.89844 12.2613 5.89844 10C5.89844 7.73867 7.73867 5.89844 10 5.89844C12.2613 5.89844 14.1016 7.73867 14.1016 10C14.1016 12.2613 12.2613 14.1016 10 14.1016ZM14.1016 7.07031C13.4555 7.07031 12.9297 6.54453 12.9297 5.89844C12.9297 5.25234 13.4555 4.72656 14.1016 4.72656C14.7477 4.72656 15.2734 5.25234 15.2734 5.89844C15.2734 6.54453 14.7477 7.07031 14.1016 7.07031Z" fill="currentColor" />
          <path d="M10 7.07031C8.38469 7.07031 7.07031 8.38469 7.07031 10C7.07031 11.6153 8.38469 12.9297 10 12.9297C11.6153 12.9297 12.9297 11.6153 12.9297 10C12.9297 8.38469 11.6153 7.07031 10 7.07031Z" fill="currentColor" />
          <path d="M17.0312 0H2.96875C1.35344 0 0 1.35344 0 2.96875V17.0312C0 18.6466 1.35344 20 2.96875 20H17.0312C18.6466 20 20 18.6466 20 17.0312V2.96875C20 1.35344 18.6466 0 17.0312 0ZM17.6172 14.6875C17.6172 16.3028 16.3028 17.6172 14.6875 17.6172H5.3125C3.69719 17.6172 2.38281 16.3028 2.38281 14.6875V5.3125C2.38281 3.69719 3.69719 2.38281 5.3125 2.38281H14.6875C16.3028 2.38281 17.6172 3.69719 17.6172 5.3125V14.6875Z" fill="currentColor" />
        </g>
        <defs>
          <clipPath id="clip0_3215_30245">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>,
      href: '#'
    },
    {
      name: 'LinkedIn',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <g clipPath="url(#clip0_3215_30252)">
          <path d="M17.2727 0H2.72727C2.00396 0 1.31026 0.287337 0.7988 0.7988C0.287337 1.31026 0 2.00396 0 2.72727L0 17.2727C0 17.996 0.287337 18.6897 0.7988 19.2012C1.31026 19.7127 2.00396 20 2.72727 20H17.2727C17.996 20 18.6897 19.7127 19.2012 19.2012C19.7127 18.6897 20 17.996 20 17.2727V2.72727C20 2.00396 19.7127 1.31026 19.2012 0.7988C18.6897 0.287337 17.996 0 17.2727 0ZM6.81818 15.8273C6.81833 15.8827 6.80754 15.9377 6.78642 15.989C6.7653 16.0402 6.73427 16.0868 6.6951 16.1261C6.65594 16.1654 6.60941 16.1965 6.55819 16.2178C6.50697 16.2391 6.45205 16.25 6.39659 16.25H4.6C4.54444 16.2502 4.48941 16.2393 4.43805 16.2181C4.3867 16.1969 4.34004 16.1658 4.30075 16.1265C4.26147 16.0872 4.23034 16.0406 4.20915 15.9892C4.18795 15.9379 4.17712 15.8828 4.17727 15.8273V8.29545C4.17727 8.18334 4.22181 8.07582 4.30109 7.99654C4.38036 7.91726 4.48789 7.87273 4.6 7.87273H6.39659C6.50851 7.87303 6.61574 7.9177 6.69477 7.99694C6.7738 8.07619 6.81818 8.18354 6.81818 8.29545V15.8273ZM5.49773 7.15909C5.1606 7.15909 4.83104 7.05912 4.55073 6.87182C4.27042 6.68453 4.05195 6.41831 3.92293 6.10685C3.79392 5.79538 3.76016 5.45265 3.82593 5.12201C3.8917 4.79136 4.05405 4.48763 4.29243 4.24925C4.53082 4.01086 4.83454 3.84852 5.16519 3.78275C5.49584 3.71698 5.83856 3.75074 6.15003 3.87975C6.46149 4.00876 6.72771 4.22724 6.91501 4.50755C7.1023 4.78786 7.20227 5.11742 7.20227 5.45455C7.20227 5.90662 7.02269 6.34018 6.70302 6.65984C6.38336 6.97951 5.9498 7.15909 5.49773 7.15909ZM16.2091 15.8568C16.2092 15.9079 16.1993 15.9585 16.1798 16.0057C16.1603 16.0529 16.1317 16.0958 16.0956 16.132C16.0595 16.1681 16.0166 16.1967 15.9694 16.2162C15.9221 16.2357 15.8715 16.2456 15.8205 16.2455H13.8886C13.8376 16.2456 13.787 16.2357 13.7397 16.2162C13.6925 16.1967 13.6496 16.1681 13.6135 16.132C13.5774 16.0958 13.5488 16.0529 13.5293 16.0057C13.5098 15.9585 13.4999 15.9079 13.5 15.8568V12.3284C13.5 11.8011 13.6545 10.0193 12.1216 10.0193C10.9341 10.0193 10.692 11.2386 10.6443 11.7864V15.8614C10.6443 15.9635 10.6042 16.0615 10.5325 16.1342C10.4608 16.2069 10.3634 16.2485 10.2614 16.25H8.39545C8.34447 16.25 8.29399 16.2399 8.2469 16.2204C8.19981 16.2008 8.15705 16.1722 8.12105 16.1361C8.08505 16.1 8.05653 16.0571 8.03712 16.01C8.01772 15.9629 8.00781 15.9123 8.00795 15.8614V8.2625C8.00781 8.21152 8.01772 8.16101 8.03712 8.11386C8.05653 8.06672 8.08505 8.02386 8.12105 7.98776C8.15705 7.95166 8.19981 7.92301 8.2469 7.90347C8.29399 7.88392 8.34447 7.87386 8.39545 7.87386H10.2614C10.3644 7.87386 10.4633 7.91481 10.5362 7.98769C10.6091 8.06058 10.65 8.15943 10.65 8.2625V8.91932C11.0909 8.25682 11.7443 7.74773 13.1386 7.74773C16.2273 7.74773 16.2068 10.6318 16.2068 12.2159L16.2091 15.8568Z" fill="currentColor" />
        </g>
        <defs>
          <clipPath id="clip0_3215_30252">
            <rect width="20" height="20" fill="white" />
          </clipPath>
        </defs>
      </svg>,
      href: '#'
    },
  ];

  return (
    <footer className="w-full  bg-[#0D0D0D] text-white pt-8 md:pt-15 pb-5 md:pb-10">
      {/* Top CTA Section */}
      <div className="max-w-7xl mx-auto border-b pb-8 border-gray-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mx-4 md:mx-0">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#909090]">
            Get started <span className="italic font-playfair">today</span>
          </h2>
          <Button
            size="lg"
            className="flex gap-3 items-center bg-[#FF5E32] hover:bg-[#FF5E31]/90 text-white rounded-lg text-sm md:text-base font-medium px-3.5 py-3 w-full md:w-auto cursor-pointer transition-colors duration-200"
          >
            Start Free Trial Now
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M0.75 9.08333L9.08333 0.75M9.08333 0.75H0.75M9.08333 0.75V9.08333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto py-4 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-end md:gap-32 mx-4 md:mx-0">
          {/* Logo Section */}
          <div className="lg:col-span-1 flex flex-col justify-between gap-4">
            <Image
              src="/assets/logo/Proshar White Logo.svg"
              alt="Proshar Logo"
              width={150}
              height={50}
            />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base md:text-lg font-medium mb-2 md:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 md:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-gray-400 hover:text-[#FF5E32] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-base md:text-lg font-medium mb-2 md:mb-4">Useful Links</h4>
            <ul className="space-y-1.5 md:space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-gray-400 hover:text-[#FF5E32] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-base md:text-lg font-medium mb-2 md:mb-4">Socials</h4>
            <ul className="space-y-1.5 md:space-y-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      {...(social.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex items-center gap-3 text-sm md:text-base text-gray-400 hover:text-[#FF5E32] transition-colors duration-200 group"
                    >
                      {social.icon}
                      {social.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="border-t border-gray-800 mt-7 md:mt-16 pt-6 md:pt-12 mx-4 md:mx-0">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-8">
            <div className="w-full flex flex-row gap-8 md:gap-8 space-between md:space-start">
              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="bg-gray-800 p-1.5 md:p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" className="w-4.5 h-4.5" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M10.3229 5.76686C10.5737 5.76659 10.8222 5.8158 11.054 5.91167C11.2858 6.00755 11.4965 6.14821 11.6739 6.3256C11.8512 6.50298 11.9919 6.71362 12.0878 6.94544C12.1837 7.17725 12.2329 7.42571 12.2326 7.67657C12.2326 7.81297 12.2868 7.94378 12.3832 8.04023C12.4797 8.13667 12.6105 8.19086 12.7469 8.19086C12.8833 8.19086 13.0141 8.13667 13.1105 8.04023C13.207 7.94378 13.2612 7.81297 13.2612 7.67657C13.2618 7.29053 13.1862 6.90816 13.0388 6.55139C12.8914 6.19462 12.6749 5.87045 12.402 5.59748C12.129 5.32451 11.8048 5.1081 11.4481 4.96066C11.0913 4.81322 10.7089 4.73765 10.3229 4.73829C10.1865 4.73829 10.0557 4.79247 9.95922 4.88892C9.86278 4.98536 9.80859 5.11617 9.80859 5.25257C9.80859 5.38897 9.86278 5.51978 9.95922 5.61623C10.0557 5.71267 10.1865 5.76686 10.3229 5.76686Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M10.3256 3.34266C10.895 3.34033 11.4591 3.45115 11.9853 3.66869C12.5115 3.88622 12.9892 4.20614 13.3907 4.60986C13.7944 5.01137 14.1144 5.48909 14.3319 6.01527C14.5494 6.54146 14.6603 7.10563 14.6579 7.675C14.6573 7.8114 14.7109 7.94246 14.8069 8.03936C14.9029 8.13626 15.0334 8.19105 15.1698 8.19169C15.3062 8.19233 15.4373 8.13875 15.5342 8.04276C15.6311 7.94676 15.6859 7.8162 15.6865 7.6798C15.6898 6.97452 15.5528 6.27561 15.2835 5.62378C15.0141 4.97195 14.6178 4.3802 14.1176 3.883C13.6204 3.38277 13.0286 2.98644 12.3768 2.71709C11.725 2.44774 11.0261 2.31075 10.3208 2.31409C10.1844 2.31473 10.0538 2.36952 9.95783 2.46642C9.86183 2.56332 9.80826 2.69438 9.8089 2.83078C9.80953 2.96717 9.86433 3.09773 9.96122 3.19373C10.0581 3.28973 10.1892 3.3433 10.3256 3.34266ZM9.49998 12.8295C9.56406 12.8678 9.63845 12.8853 9.71288 12.8795C9.78731 12.8737 9.85811 12.845 9.91552 12.7973L11.551 11.4348C11.7519 11.2675 12.0282 11.2222 12.2716 11.3175C13.3359 11.7255 14.4008 11.9271 15.465 11.9189C15.5602 11.917 15.6549 11.934 15.7434 11.9691C15.832 12.0042 15.9127 12.0565 15.9808 12.1231C16.0489 12.1897 16.1031 12.2691 16.1401 12.3569C16.1772 12.4446 16.1964 12.5388 16.1967 12.6341C16.2008 13.4295 16.2008 14.672 16.2008 15.4393C16.2007 15.6234 16.1302 15.8004 16.0037 15.934C15.8772 16.0677 15.7043 16.1478 15.5206 16.158L14.7608 16.1998C7.6081 16.1998 1.80078 10.3925 1.80078 3.2398L1.84261 2.48003C1.85277 2.29629 1.93291 2.12341 2.06656 1.99691C2.2002 1.8704 2.37721 1.79987 2.56124 1.7998H5.39187C5.58164 1.79998 5.76367 1.87507 5.89837 2.00874C6.03307 2.14242 6.10955 2.32387 6.11118 2.51363C6.13175 3.58883 6.33678 4.66403 6.70364 5.73923C6.78661 5.97718 6.73792 6.24118 6.57678 6.43455C6.20032 6.88849 5.5153 7.71066 5.2033 8.08506C5.15514 8.14237 5.12608 8.21328 5.12018 8.2879C5.11428 8.36253 5.13183 8.43713 5.17038 8.50129C6.23888 10.2756 7.7253 11.7616 9.49998 12.8295Z" fill="white" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400 mb-0.5">Have a question?</p>
                  <a
                    href="tel:01711472619"
                    className="text-sm md:text-base font-medium hover:text-orange-500 transition-colors"
                  >
                    01711472619
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="bg-gray-800 p-1.5 md:p-3 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-4.5 h-4.5">
                    <path d="M16.0739 4.6609L11.7067 9L16.0739 13.3391C16.1529 13.1741 16.2008 12.9917 16.2008 12.7969V5.20312C16.2008 5.0083 16.1529 4.82591 16.0739 4.6609ZM14.9352 3.9375H3.06641C2.87158 3.9375 2.68919 3.9854 2.52418 4.06434L8.10596 9.61799C8.59949 10.1115 9.40207 10.1115 9.89561 9.61799L15.4774 4.06434C15.3124 3.9854 15.13 3.9375 14.9352 3.9375ZM1.92763 4.6609C1.84868 4.82591 1.80078 5.0083 1.80078 5.20312V12.7969C1.80078 12.9917 1.84868 13.1741 1.92763 13.3391L6.29485 9L1.92763 4.6609Z" fill="white" />
                    <path d="M11.1094 9.59668L10.4914 10.2147C9.66907 11.037 8.33097 11.037 7.50862 10.2147L6.89066 9.59668L2.52344 13.9358C2.68845 14.0147 2.87084 14.0626 3.06566 14.0626H14.9344C15.1292 14.0626 15.3116 14.0147 15.4766 13.9358L11.1094 9.59668Z" fill="white" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs md:text-sm text-gray-400 mb-0.5">Email Us</p>
                  <a
                    href="mailto:support@proshar.com"
                    className="text-sm md:text-base font-medium hover:text-orange-500 transition-colors"
                  >
                    support@proshar.com
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="w-full text-gray-400 text-sm text-center md:text-right mt-2 md:mt-0">
              © {new Date().getFullYear()}. Proshar, All Right Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
