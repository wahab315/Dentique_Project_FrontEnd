import Layout from "./../components/common/layout/layout";
import HomeHero from "./../components/home/hero/HomeHero";
import Features from "./../components/home/features/Features";
import WhoWeAre from "./../components/home/whoweare/WhoWeAre";
import ServiceHome from "./../components/home/servicehome/ServiceHome";
import Appointment from "./../components/home/appointment/Appointment";
import AppoitmentSteps from "./../components/common/appoitmentsteps/AppoitmentSteps";
import Stats from "./../components/common/stats/Stats";
import Services from "./../components/home/servicesSection/Services";
import ScheduleDemo from "./../components/home/scheduledemo/ScheduleDemo";
import FeedBack from "./../components/common/feedback/FeedBack";
import MoneyBack from "./../components/common/moneyback/MoneyBack";
import ContactForm from "./../components/common/contactform/ContactForm";

export default function Home({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <HomeHero data={pageData?.Hero} />
      <Features data={pageData?.keyFeatures} />
      <WhoWeAre data={pageData?.whoWeAre} />
      <ServiceHome data={pageData?.servicesHome} />
      <Appointment data={pageData?.Appointment} />
      <AppoitmentSteps data={pageData?.appointmentSteps} />
      <Stats data={pageData?.Stats} />
      <Services data={pageData?.service} />
      <ScheduleDemo data={pageData?.scheduleDemo} />
      <FeedBack data={pageData?.feedback} />
      <MoneyBack data={pageData?.moneyBack} />
      <ContactForm />
    </Layout>
  );
}
export async function getStaticProps() {
  let pageData = null;
  let siteData = null;

  try {
    pageData = await (
      await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/home?populate=deep`)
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
