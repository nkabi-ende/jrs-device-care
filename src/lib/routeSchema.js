import { discoverySchema } from "../pages/discovery.js";
import { iphoneSchema } from "../pages/iphone.js";
import { academyCourseSchema } from "../pages/academyCourses.js";
import { cctvSchema } from "../pages/cctvPage.js";
import { getPageHead, siteOrigin as origin } from "./pageHead.js";
import { breadcrumb, publisher, academy } from "./editorialSchema.js";

const business={'@context':'https://schema.org','@graph':[{'@type':['LocalBusiness','ElectronicsStore'],'@id':origin+'/#business',name:'JRs Device Care',alternateName:"Junior's Device Care",url:origin+'/',logo:origin+'/jrs-logo.jpeg',image:origin+'/jrs-logo.jpeg',telephone:'+27716865256',email:'enquiries@jrsdevicecare.co.za',description:'Phone, tablet, laptop and electronics repair technicians in Newlands West, Durban, offering repairs, training, business servicing and second-hand devices.',address:{'@type':'PostalAddress',addressLocality:'Newlands West',addressRegion:'KwaZulu-Natal',addressCountry:'ZA'},areaServed:[{'@type':'City',name:'Durban'},{'@type':'Place',name:'Newlands West'},{'@type':'AdministrativeArea',name:'KwaZulu-Natal'}],hasOfferCatalog:{'@type':'OfferCatalog',name:'Device Care Services',itemListElement:[{'@type':'OfferCatalog',name:'Phone, tablet, laptop and electronics repairs',url:origin+'/repairs/'},{'@type':'OfferCatalog',name:'Device repair technician training',url:origin+'/academy/'},{'@type':'OfferCatalog',name:'Corporate device servicing',url:origin+'/corporate/'},{'@type':'OfferCatalog',name:'CCTV camera installation',url:origin+'/cctv/'},{'@type':'OfferCatalog',name:'Second-hand devices',url:origin+'/shop/'}]}},{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'JRs Device Care',publisher:{'@id':origin+'/#business'},inLanguage:'en-ZA'}]};

const serviceNames = {
  "phone-screen-repairs-durban": "Phone screen replacement",
  "corporate/fleet-repairs": "Business device fleet repairs",
  corporate: "Corporate device support",
  pricing: "Device repair assessments and quotes",
  franchise: "Repair franchise enquiries"
};
export function getPageSchema(key,page,path) {
  if (key === "home") return business;
  const url=origin+path, name=getPageHead(page,path).title;
  const base=discoverySchema(key);
  const graph=base?.["@graph"] ? [...base["@graph"]] : [];
  const type=key==="contact"?"ContactPage":key==="blog"||key==="shop"?"CollectionPage":"WebPage";
  const generic={"@type":type,"@id":url+"#page",name,url,description:page.description,inLanguage:"en-ZA",
    isPartOf:{"@id":origin+"/#website"},about:{"@id":origin+"/#business"},image:origin+page.image};
  if(key==="academy") graph.push(...academyCourseSchema()["@graph"]);
  if(key==="academy/beginner"){
    const course=academyCourseSchema()["@graph"].find(n=>n["@type"]==="Course");
    graph.push(academy,{...course,url,offers:{...course.offers,url}});
    generic.mainEntity={"@id":course["@id"]};
  }
  const service=key==="cctv"?cctvSchema(origin):key==="iphone-repair-prices"?iphoneSchema:base?.["@type"]==="Service"?base:null;
  if(service || serviceNames[key]){
    const label=serviceNames[key]||service.name||service.serviceType;
    const node={...service,"@type":"Service","@id":url+"#service",name:label,serviceType:service?.serviceType||label,
      description:page.description,url,image:origin+page.image,provider:{"@id":publisher["@id"]},
      areaServed:["Newlands West","Durban","KwaZulu-Natal"]};
    delete node["@context"];
    generic.mainEntity={"@id":node["@id"]};
    graph.push(node);
  }
  if(!graph.some(n=>n["@id"]===publisher["@id"])) graph.push(publisher);
  if(!graph.some(n=>n["@type"]==="BreadcrumbList")){
    const trail=breadcrumb(path,name.split(" | ")[0]);
    const parent=key.startsWith("academy/")?"academy":key.startsWith("corporate/")?"corporate":key==="phone-screen-repairs-durban"?"repairs":null;
    if(parent){
      trail.itemListElement[1].position=3;
      trail.itemListElement.splice(1,0,{"@type":"ListItem",position:2,name:{academy:"JR’s Academy",corporate:"Corporate device support",repairs:"Device repairs"}[parent],item:origin+"/"+parent+"/"});
    }
    graph.push(trail);
  }
  if(!graph.some(n=>["ProfilePage","CollectionPage","WebPage"].includes(n["@type"]))) graph.unshift(generic);
  return {"@context":"https://schema.org","@graph":graph};
}
