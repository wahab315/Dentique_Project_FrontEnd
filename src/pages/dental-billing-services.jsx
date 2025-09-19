import ContactForm from "./../components/common/contactform/ContactForm";
import Layout from "./../components/common/layout/layout";
import Benefits from "./../components/dental-billing-services/benefits/Benefits";
import Consultation from "./../components/dental-billing-services/consultation/Consultation";
import DigitalPractive from "./../components/dental-billing-services/digital-practice/DigitalPractive";
import Hero from "./../components/dental-billing-services/hero/Hero";
import Pricing from "./../components/dental-billing-services/pricing/Pricing";
import Services from "./../components/dental-billing-services/services/Services";
import WhoWeServe from "./../components/dental-billing-services/who-we-serve/WhoWeServe";

export default function DentalBillingServices({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo?.[0]}>
      <Hero data={pageData?.Hero} />
      <Services data={pageData?.services} cards={pageData?.serviceCards} />
      <Benefits data={pageData?.Benefits} />
      <Pricing data={pageData?.Pricing} />
      <DigitalPractive data={pageData?.dentalPractice} />
      <WhoWeServe data={pageData?.whoWeServe} />
      <Consultation data={pageData?.consultation} />
      <ContactForm />
    </Layout>
  );
}

export async function getStaticProps() {
  let pageData = null;
  let siteData = null;

  try {
    pageData = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/dental-billing-service?populate=deep`,
      )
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
