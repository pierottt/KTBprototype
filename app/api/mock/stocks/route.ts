import stocksData from "@/data/stocks.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(stocksData);
}
