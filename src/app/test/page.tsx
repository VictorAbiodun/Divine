import { redirect } from "next/navigation";

export default async function DefaultTestRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const query = ref ? `?ref=${encodeURIComponent(ref)}` : "";
  redirect(`/test/nigerian${query}`);
}
