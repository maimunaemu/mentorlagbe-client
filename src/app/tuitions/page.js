import { Suspense } from "react";
import { TuitionMarketplace, TuitionMarketplaceSkeleton } from "@/components/tuition/TuitionMarketplace";
import { getTuitions } from "@/lib/api";

export const metadata = {
  title: "Browse Tuitions",
};

function readPage(value) {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return 1;
  const parsedPage = Number(value);
  return Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

async function TuitionResults({ searchParams }) {
  const params = await searchParams;
  const filters = {
    search: typeof params?.search === "string" ? params.search : "",
    subject: typeof params?.subject === "string" ? params.subject : "",
    classLevel:
      typeof params?.classLevel === "string" ? params.classLevel : "",
    mode: typeof params?.mode === "string" ? params.mode : "",
    page: readPage(params?.page),
  };
  const result = await getTuitions(filters);

  return (
    <TuitionMarketplace
      key={JSON.stringify(filters)}
      initialFilters={filters}
      result={result}
    />
  );
}

export default function TuitionsPage({ searchParams }) {
  return (
    <Suspense fallback={<TuitionMarketplaceSkeleton fullPage />}>
      <TuitionResults searchParams={searchParams} />
    </Suspense>
  );
}
