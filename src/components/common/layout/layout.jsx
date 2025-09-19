import Header from "../header/Header";
import Footer from "../footer/Footer";
import { ToastContainer } from "react-toastify";
import SEOtags from "../SEOtags/SEOtags";

function Layout({ children, siteData, seoData }) {
  return (
    <>
      <SEOtags data={seoData} />
      <ToastContainer />
      <Header data={siteData?.Header[0]} top={siteData?.topHeader} />
      {children}
      <Footer data={siteData?.footer[0]} />
    </>
  );
}

export default Layout;
