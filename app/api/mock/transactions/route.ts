import transactionsData from "@/data/transactions.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(transactionsData);
}
