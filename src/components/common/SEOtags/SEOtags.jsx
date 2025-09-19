import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import imageResolver from "@/utils/image-resolver";

export default function SEOtags({ data }) {
  const noIndex = !data?.indexThisPage;
  const noFollow = !data?.followThisPage;

  const router = useRouter();

  return (
    <>
      <Head>
        <title>{data?.title}</title>
        <meta name="title" content={data?.title !== null && data?.title}></meta>

        <meta
          name="description"
          content={data?.description || undefined}
        ></meta>
        <meta
          name="google-site-verification"
          content="SVtWEKcX6svuyqFrJaJVvD-I_mCKpzu2uEEal0CLOsM"
        />
        <meta name="keywords" content={data?.keywords || undefined} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        ></meta>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/android-chrome-192x192.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="512x512"
          href="/android-chrome-512x512.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="canonical"
          href={`https://dentiquebillingsolutions.com${router.asPath}`}
        />
        <meta
          name="title"
          property="og:title"
          content={data?.ogTitle || undefined}
        />
        <meta
          name="description"
          property="og:description"
          content={data?.ogDescription || undefined}
        />
        <meta
          name="image"
          property="og:image"
          content={`https://admin.dentiquebillingsolutions.com${data?.ogUrl}`}
        />
        <meta
          name="url"
          property="og:url"
          content={`https://dentiquebillingsolutions.com${router.asPath}`}
        />
        <meta name="twitter:title" content={data?.twitterTitle || undefined} />
        <meta
          name="twitter:description"
          content={data?.twitterDescription || undefined}
        />
        <meta
          name="twitter:image"
          content={imageResolver(data?.twitterImage).path || undefined}
        />
        <meta name="twitter:card" content={data?.twitterCard || undefined} />
        {noFollow && noIndex && <meta name="robots" content="nofollow" />}
        {data?.noIndex && !noFollow && <meta name="robots" content="noindex" />}
        {noFollow && data?.noIndex && (
          <meta name="robots" content="noindex, nofollow" />
        )}
        {!noFollow && noIndex && <meta name="robots" content="index, follow" />}
        {!noFollow && !noIndex && (
          <meta name="robots" content="index, follow" />
        )}
      </Head>
    </>
  );
}
