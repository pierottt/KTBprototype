import chatData from "@/data/chat.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(chatData);
}
