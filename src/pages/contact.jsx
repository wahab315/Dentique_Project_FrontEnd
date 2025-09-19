import ContactForm from "./../components/common/contactform/ContactForm";
import Layout from "./../components/common/layout/layout";
import Hero from "./../components/contact/hero/Hero";
import ScheduleDemo from "./../components/home/scheduledemo/ScheduleDemo";

export default function Contact({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <Hero data={pageData?.hero[0]} />
      <ContactForm />
      <ScheduleDemo data={pageData?.scheduleDemo} />
    </Layout>
  );
}

export async function getStaticProps() {
  let pageData = null;
  let siteData = null;

  try {
    pageData = await (
      await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/contact?populate=deep`,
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
