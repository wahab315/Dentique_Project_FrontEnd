import Layout from "./../components/common/layout/layout";
import Hero from "./../components/faq/hero/Hero";
import Questions from "./../components/faq/questions/Questions";

export default function Faq({ pageData, siteData }) {
  return (
    <Layout siteData={siteData} seoData={pageData?.Seo}>
      <main className="min-h-screen">
        <Hero data={pageData?.hero[0]} />
        <Questions
          data={pageData?.commonQuestions}
          data1={pageData?.technicalQuestions}
        />
      </main>
    </Layout>
  );
}

export async function getStaticProps() {
  let pageData = null;
  let siteData = null;

  try {
    pageData = await (
      await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/faq?populate=deep`)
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
