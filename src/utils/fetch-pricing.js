export const fetchPricingData = async (page) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/${page}?populate=deep`,
      { next: { revalidate: 3600 } },
    )
      .then((res) => res.json())
      .then((res) => res.data.attributes);
    return res;
  } catch (error) {
    console.log("error", error);
  }
};
