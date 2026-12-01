import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { caseStudies } from "@/lib/cases";
import { guides } from "@/lib/learn";
import { platforms } from "@/lib/platforms";
import { updates } from "@/lib/updates";

const keyPattern = /^[A-Za-z0-9-]{8,128}$/;

function publicUrls() {
  const paths = [
    "/",
    "/about",
    "/map",
    "/dashboard",
    "/cases",
    "/platforms",
    "/learn",
    "/advertise",
    ...updates.map((item) => `/updates/${item.slug}`),
    ...caseStudies.map((item) => `/cases/${item.slug}`),
    ...guides.map((item) => `/learn/${item.slug}`),
    ...platforms.map((item) => `/platforms/${item.slug}`),
  ];
  return paths.map((path) => (path === "/" ? siteConfig.url : `${siteConfig.url}${path}`));
}

export async function POST(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  if (!key || !keyPattern.test(key)) {
    return NextResponse.json({ error: "INDEXNOW_KEY is not set" }, { status: 404 });
  }
  if (request.headers.get("authorization") !== `Bearer ${key}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const host = new URL(siteConfig.url).host;
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${siteConfig.url}/${key}.txt`,
      urlList: publicUrls(),
    }),
  });

  return NextResponse.json({ ok: response.ok, status: response.status }, { status: response.ok ? 200 : 502 });
}
