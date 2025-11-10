import savingsData from "@/data/savings.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(savingsData);
}
