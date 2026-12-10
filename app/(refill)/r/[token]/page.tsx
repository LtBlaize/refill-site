import { tableLabel } from "../../../../lib/table-label";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getContext, type Context } from "@/lib/refill";
import RefillForm from "./RefillForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Refills",
  robots: { index: false, follow: false },
};

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <main className="wrap">
      <div className="notice">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </main>
  );
}

export default async function RefillPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  let ctx: Context;
  try {
    ctx = await getContext(token);
  } catch (e) {
    console.error("refill page: context lookup failed", e);
    return <Notice title="Something went wrong" text="Please ask your server for help." />;
  }

  if (ctx.kind === "invalid") {
    return <Notice title="QR code not valid" text="This QR code isn't valid. Please ask your server." />;
  }
  if (ctx.kind === "closed") {
    redirect("/");
  }
  if (ctx.items.length === 0) {
    return (
      <Notice
        title={`${tableLabel(ctx.tableNumber)}`}
        text="No refill items are available right now. Please ask your server."
      />
    );
  }

  return <RefillForm token={token} tableNumber={ctx.tableNumber} items={ctx.items} />;
}
