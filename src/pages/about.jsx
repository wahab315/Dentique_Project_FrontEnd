import Image from "next/image";
import Layout from "./../components/common/layout/layout";
import Hero from "./../components/about/Hero";
import PresidentBio from "./../components/about/PresidentBio";
import AboutUs from "./../components/about/AboutUs";
import ChooseUs from "./../components/about/ChooseUs";
import CTASection from "./../components/about/CTASection";
import FeedBack from "./../components/common/feedback/FeedBack";
import MoneyBack from "./../components/common/moneyback/MoneyBack";
import ContactForm from "./../components/common/contactform/ContactForm";

export default function About({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <main className="min-h-screen">
        <div className="relative">
          <Image
            alt="background"
            src="/imgs/about-bg.webp"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-white w-full h-full bg-opacity-90" />
          <Hero data={pageData?.hero} />
          <PresidentBio data={pageData?.presidentBio?.[0]} />
        </div>
        <AboutUs data={pageData?.aboutUs} />
        <ChooseUs data={pageData?.chooseUs} />
        <CTASection data={pageData?.CTASection} data1={pageData?.chooseUs} />
        <FeedBack data={pageData?.feedback} />
        <MoneyBack data={pageData?.moneyBack} />
        <ContactForm />
      </main>
    </Layout>
  );
}

export async function getStaticProps() {
  let pageData = null;
  let siteData = null;

  try {
    pageData = await (
      await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/about?populate=deep`)
    ).json();
    siteData = await (
      await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/layout?populate=deep`)
    ).json();
  } catch (err) {
    console.log(err);
  }
  return {
    props: {
      pageData: pageData?.data?.attributes || "null",
      siteData: siteData?.data?.attributes || "null",
    },
  };
}
