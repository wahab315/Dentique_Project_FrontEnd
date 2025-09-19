import ContactForm from "./../components/common/contactform/ContactForm";
import Layout from "./../components/common/layout/layout";
import MoneyBack from "./../components/common/moneyback/MoneyBack";
import Advantages from "./../components/pricing/advantages/Advantages";
import HeroPricing from "./../components/pricing/hero/HeroPricing";
import MoneyBackServices from "./../components/pricing/moneybackservice/MoneyBackServices";
import NoHiddenCharges from "./../components/pricing/no-hidden-charges/NoHiddenCharges";

export default function Pricing({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <main className="min-h-screen">
        <HeroPricing data={pageData?.hero} data1={pageData} />
        <NoHiddenCharges data={pageData?.noHiddenCharges} />
        <Advantages data={pageData?.advantages} />
        <MoneyBackServices data={pageData?.moneyBackServices[0]} />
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
      await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/pricing?populate=deep`,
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
