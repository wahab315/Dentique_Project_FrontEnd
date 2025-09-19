import ContactForm from "./../components/common/contactform/ContactForm";
import FeedBack from "./../components/common/feedback/FeedBack";
import Layout from "./../components/common/layout/layout";
import MoneyBack from "./../components/common/moneyback/MoneyBack";
import Stats from "./../components/common/stats/Stats";
import ScheduleDemo from "./../components/home/scheduledemo/ScheduleDemo";
import Services from "./../components/home/servicesSection/Services";
import HeroService from "./../components/payment-processing/hero/HeroService";
import Steps from "./../components/payment-processing/steps/Steps";

export default function PaymentProcessing({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <main className="min-h-screen">
        <HeroService data={pageData?.hero} />
        <Steps data={pageData?.serviceCard} desc={pageData?.description} />
        <Stats data={pageData?.Stats} />
        <Services data={pageData?.services[0]} />
        <ScheduleDemo data={pageData?.scheduleDemo} />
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
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/insurance-verification-page?populate=deep`,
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
