import { initializeEditorial } from "./editorial.js";
import { discoveryPages, discoverySchema } from "./discovery.js";
import { iphonePages, iphoneSchema } from "./iphone.js";
import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { getPageHead } from "../lib/pageHead.js";
import landingPages from "./landingPages.json";
import homeHero from "./homeHero.html?raw";
import { renderAcademyPage, academyCourseSchema } from "./academyCourses.js";
import businessIndustries from "./businessIndustries.html?raw";
import siteChrome from "../components/siteChrome.json";
import franchiseMeta from "./franchiseMeta.json";
import franchiseHtml from "./franchise.html?raw";
import franchiseCss from "./franchise.css?raw";
import { renderFranchisePage } from "./franchisePage.js";
import { initializeProspectus } from "./prospectus.js";
import { initializeEnquiryForm } from "./enquiryForm.js";
import { initializeLanding } from "./landing.js";
import { initializeIndustrySlideshow } from "./businessIndustries.js";
import { initializeSiteMenu, renderLandingHeader } from "../components/siteHeader.js";

import cctvMeta from "./cctvMeta.json";
import cctvHtml from "./cctv.html?raw";
import cctvCss from "./cctv.css?raw";
import { renderCctvPage, initializeCctv, cctvSchema } from "./cctvPage.js";

const pages = {
  cctv: { ...cctvMeta, html: renderCctvPage(siteChrome, cctvCss, cctvHtml) },
  ...landingPages,
  ...iphonePages(landingPages),
  ...discoveryPages({...landingPages, ...iphonePages(landingPages)}),
  home: { ...landingPages.home, html: landingPages.home.html.replace("<!-- home-hero -->", homeHero) },
  academy: { ...landingPages.academy, html: renderAcademyPage(landingPages.academy.html) },
  corporate: { ...landingPages.corporate, html: landingPages.corporate.html.replace("<!-- business-industries -->", businessIndustries) },
  franchise: {
    ...franchiseMeta,
    html: renderFranchisePage(siteChrome, franchiseCss, franchiseHtml),
  },
};
type PageName = Extract<keyof typeof pages, string>;
export default function Index({ page = "home" }: { page?: PageName }) {
  const content = pages[page];
  const path = page === "home" ? "/" : `/${page}/`;
  const root = useRef<HTMLDivElement>(null);
  const html = renderLandingHeader(content.html, path);
  useEffect(() => {
    const disposeLanding = page !== "franchise" && page !== "cctv" ? initializeLanding() : undefined;
    const franchiseForm = root.current?.querySelector<HTMLFormElement>("#franchiseEnquiryForm");
    const franchiseStatus = franchiseForm?.querySelector('[role="status"]');
    const disposeFranchise = franchiseForm && franchiseStatus
      ? initializeEnquiryForm(franchiseForm, franchiseStatus, "franchise")
      : undefined;
    if (franchiseForm) franchiseForm.hidden = false;
    const disposeCctv = page === "cctv" ? initializeCctv(root.current) : undefined;
    const disposeProspectus = page === "academy" ? initializeProspectus() : undefined;
    const disposeEditorial = initializeEditorial(root.current, page);
    const disposeMenu = initializeSiteMenu(root.current);
    const disposeSlideshow = page === "corporate" ? initializeIndustrySlideshow(root.current) : undefined;
    return () => {
      disposeLanding?.();
      disposeFranchise?.();
      disposeCctv?.();
      disposeProspectus?.();
      disposeMenu?.();
      disposeEditorial?.();
      disposeSlideshow?.();
    };
  }, [page]);
  return <>
    <Helmet {...getPageHead(content, path)}>
      {discoverySchema(page) && <script type="application/ld+json">{JSON.stringify(discoverySchema(page))}</script>}
      {page === "iphone-repair-prices" && <script type="application/ld+json">{JSON.stringify(iphoneSchema)}</script>}
      {page === "cctv" && <script type="application/ld+json">{JSON.stringify(cctvSchema("https://jrsdevicecare.co.za"))}</script>}
      {page === "academy" && <script type="application/ld+json">{JSON.stringify(academyCourseSchema())}</script>}
    </Helmet>
    <div ref={root} className="jrs-home" dangerouslySetInnerHTML={{ __html: html }} />
  </>;
}
