import familyData from "@/data/family.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(familyData);
}
