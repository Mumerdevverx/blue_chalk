import React, { useState, useEffect } from "react";
import bluetwitter from "../../assets/footerlogo/bluetwitter.svg";
import facebook from "../../assets/footerlogo/facebook.svg";
import instagram from "../../assets/footerlogo/instagram.svg";
import mail from "../../assets/footerlogo/mail.svg";
import phone from "../../assets/footerlogo/phone.svg";
// import whitetwitter from "../../assets/footerlogo/whitetwitter.svg";
import API_BASE_URL from "../../config/api";

// ✅ FALLBACK DATA (agar API fail ho)
const fallbackFooter = {
  address: {
    street: "68 Jay Street Suite 201",
    city: "Brooklyn",
    state: "NY",
    zipCode: "11201",
    fullAddress: "68 Jay Street Suite 201, Brooklyn, NY 11201",
  },
  phone: "347.410.8445",
  email: "hello@bluechalk.com",
  socialLinks: {
    twitter: "https://x.com/BlueChalkMedia",
    facebook: "https://www.facebook.com/BlueChalkMedia",
    instagram: "https://www.instagram.com/bluechalkmedia",
    emailLink: "https://bluechalk.com/contact/",
  },
  footerLinks: {
    privacyPolicy: "/privacy-policy",
    termsOfUse: "/terms-of-use",
    copyrightText: "© 2026 Blue Chalk Media",
  },
};

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEmailHovered, setIsEmailHovered] = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState(null);

  // ✅ FETCH FOOTER DATA FROM API
  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/footer`);
        const data = await response.json();
        if (data.success) {
          setFooterData(data.data);
        } else {
          setFooterData(fallbackFooter);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching footer:", error);
        setFooterData(fallbackFooter);
        setLoading(false);
      }
    };
    fetchFooter();
  }, []);

  // ✅ LOADING STATE
  if (loading) {
    return (
      <footer className="w-full bg-[#293339] text-[#bdbdbd] py-10 text-center">
        <p className="text-[#C2BBB6]">Loading footer...</p>
      </footer>
    );
  }

  // ✅ Agar data nahi aaya toh fallback use karo
  const data = footerData || fallbackFooter;

  return (
    <footer className="w-full bg-[#293339] ">
      <div className="max-w-[1170px] lg:ml-18 min-h-[270px] lg:px-7 px-7 py-[40px] md:px-14 flex flex-col md:flex-row justify-between">
        {/* Left Side */}
        <div className="mb-0 md:mb-0">
          {/* ✅ DYNAMIC ADDRESS */}
          <div className="text-[16px] mt-8 leading-[23px] text-[#C2BBB6]">
            <p>{data.address?.street}</p>
            <p>
              {data.address?.city}, {data.address?.state} {data.address?.zipCode}
            </p>
          </div>

          {/* ✅ DYNAMIC PHONE */}
          <div className="flex items-center mt-[32px] gap-3">
            <img src={phone} alt="Phone" className="w-[16px] h-[16px]" />
            <span className="text-[16px] text-[#C2BBB6]">{data.phone}</span>
            {/* <img src={whitetwitter} alt="Phone" className="w-[16px] h-[16px] ml-4" /> */}
          </div>

          {/* ✅ DYNAMIC EMAIL */}
          <div
            className="inline-flex flex-nowrap items-center pb-0.5 lg:mt-[24px] max-sm:mt-2 gap-3"
            onMouseEnter={() => setIsEmailHovered(true)}
            onMouseLeave={() => setIsEmailHovered(false)}
            style={{
              borderBottom: `1px solid ${isEmailHovered ? "#188EB5" : "transparent"}`,
              transition: "border-color 200ms ease",
            }}
          >
            <img src={mail} alt="Email" className="w-[16px] h-[16px] shrink-0" />
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email || "hello@bluechalk.com")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-[#049bd7] text-[16px]"
            >
              {data.email}
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col mt-4 md:mt-8 items-start md:items-start mr-0 lg:mr-[180px]">
          {/* ✅ DYNAMIC LINKS */}
          <div className="text-[14px] max-sm:w-[70%] text-[#777f83] flex flex-wrap items-center">
            <a
              href={data.footerLinks?.privacyPolicy || "/privacy-policy"}
              className="hover:text-[#1893d2] hover:underline"
            >
              Privacy Policy
            </a>
            <span className="mx-2">|</span>
            <a
              href={data.footerLinks?.termsOfUse || "/terms-of-use"}
              className="hover:text-[#1893d2] hover:underline"
            >
              Terms of Use
            </a>
            <span className="mx-2">|</span>
            <span>{data.footerLinks?.copyrightText || "© 2026 Blue Chalk Media"}</span>
          </div>

          {/* ✅ DYNAMIC SOCIAL ICONS */}
          <div className="flex items-center mt-7 gap-3">
            {data.socialLinks?.twitter && (
              <a
                href={data.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredSocial("twitter")}
                onMouseLeave={() => setHoveredSocial(null)}
                style={{
                  borderBottom: `1px solid ${hoveredSocial === "twitter" ? "#049bd7" : "transparent"}`,
                  paddingBottom: "2px",
                  transition: "border-color 200ms ease",
                }}
              >
                <img
                  src={bluetwitter}
                  alt="Twitter"
                  className="w-[16px] h-[16px]"
                />
              </a>
            )}
            {data.socialLinks?.facebook && (
              <a
                href={data.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredSocial("facebook")}
                onMouseLeave={() => setHoveredSocial(null)}
                style={{
                  borderBottom: `1px solid ${hoveredSocial === "facebook" ? "#049bd7" : "transparent"}`,
                  paddingBottom: "2px",
                  transition: "border-color 200ms ease",
                }}
              >
                <img
                  src={facebook}
                  alt="Facebook"
                  className="w-[16px] h-[16px]"
                />
              </a>
            )}
            {data.socialLinks?.instagram && (
              <a
                href={data.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredSocial("instagram")}
                onMouseLeave={() => setHoveredSocial(null)}
                style={{
                  borderBottom: `1px solid ${hoveredSocial === "instagram" ? "#049bd7" : "transparent"}`,
                  paddingBottom: "2px",
                  transition: "border-color 200ms ease",
                }}
              >
                <img
                  src={instagram}
                  alt="Instagram"
                  className="w-[16px] h-[16px]"
                />
              </a>
            )}
            {data.socialLinks?.emailLink && (
              <a
                href={
                  data.socialLinks.emailLink.includes("@") && !data.socialLinks.emailLink.startsWith("http")
                    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.socialLinks.emailLink.replace(/^mailto:/, ''))}`
                    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.email || 'hello@bluechalk.com')}`
                }
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredSocial("email")}
                onMouseLeave={() => setHoveredSocial(null)}
                style={{
                  borderBottom: `1px solid ${hoveredSocial === "email" ? "#049bd7" : "transparent"}`,
                  paddingBottom: "2px",
                  transition: "border-color 200ms ease",
                }}
              >
                <img
                  src={mail}
                  alt="Email"
                  className="w-[16px] h-[16px]"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;