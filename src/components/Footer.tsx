import chrome from "./siteChrome.json";
import { renderSectionFooter } from "../lib/siteSections.js";
export default function Footer() {
  return <div className="jrs-home" dangerouslySetInnerHTML={{__html:renderSectionFooter(chrome.footer)}} />;
}
