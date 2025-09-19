import ContactForm from "./../components/common/contactform/ContactForm";
import FeedBack from "./../components/common/feedback/FeedBack";
import Layout from "./../components/common/layout/layout";
import MoneyBack from "./../components/common/moneyback/MoneyBack";
import Stats from "./../components/common/stats/Stats";
import ScheduleDemo from "./../components/home/scheduledemo/ScheduleDemo";
import Services from "./../components/home/servicesSection/Services";
import HeroService from "./../components/insurance-claims-processing/hero/HeroService";
import Steps from "./../components/insurance-claims-processing/steps/Steps";

export default function InsuranceClaimProcessing({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <main className="min-h-screen">
        <HeroService data={pageData?.hero} />
        <Steps data={pageData?.servicesCards} />
        <Stats data={pageData?.Stats[0]} />
        <Services data={pageData?.services} />
        <ScheduleDemo data={pageData?.scheduledemo} />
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
      await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/insurance-claim-processing-page?populate=deep`,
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
