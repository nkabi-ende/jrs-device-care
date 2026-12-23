import { author, authorSlug, articleSlug, authorPath, articlePath, feature, wordCount } from "../pages/editorial.js";
import { siteOrigin as origin } from "./pageHead.js";
export const publisher = { "@type": ["Organization","LocalBusiness","ElectronicsStore"], "@id": origin+"/#business", name:"JR’s Device Care",url:origin+"/",logo:origin+"/jrs-logo.jpeg",telephone:"+27716865256",email:"enquiries@jrsdevicecare.co.za" };
export const academy = { "@type":"EducationalOrganization","@id":origin+"/academy/#academy",name:"JR’s Device Care Academy",url:origin+"/academy/",parentOrganization:{"@id":publisher["@id"]} };
export const person = { "@type":"Person","@id":origin+authorPath+"#person", name:author.name,url:origin+authorPath,description:author.bio.join(" "),jobTitle:author.designation.split(" | "),birthPlace:{"@type":"Place",name:"Durban, South Africa"},nationality:{"@type":"Country",name:"South Africa"},knowsAbout:author.expertise,sameAs:author.profiles,affiliation:[{"@id":publisher["@id"]},{"@type":"Organization",name:"AA Wealth Management",url:"https://aawealthmanagement.co.za/"}] };
export function breadcrumb(path, label, blog=false) {
  return {"@type":"BreadcrumbList","@id":origin+path+"#breadcrumbs",itemListElement:[["Home","/"],...(blog?[["Blog","/blog/"]]:[]),[label,path]].map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:origin+p}))};
}
export function posting(path, meta) {
  return {"@type":"BlogPosting","@id":origin+path+"#article",headline:meta.headline,description:meta.description,image:origin+meta.image,author:{"@id":person["@id"]},publisher:{"@id":publisher["@id"]},datePublished:meta.datePublished,dateModified:meta.dateModified,mainEntityOfPage:origin+path,articleSection:meta.category,keywords:meta.keywords,inLanguage:"en-ZA",wordCount:meta.wordCount,citation:meta.citations};
}
export function editorialSchema(key, review) {
  const path="/"+key+"/";
  if (key===authorSlug) return {"@context":"https://schema.org","@graph":[publisher,person,{"@type":"ProfilePage","@id":origin+path+"#page",url:origin+path,name:author.name,dateCreated:author.modified,dateModified:author.modified,mainEntity:{"@id":person["@id"]},hasPart:[{"@id":origin+articlePath+"#article"},{"@id":origin+"/blog/iphone-duo-review/#article"}]},breadcrumb(path,author.name,true)]};
  if(key===articleSlug || key==="blog/iphone-duo-review") {
    const meta=key===articleSlug?{...feature,wordCount}:review;
    return {"@context":"https://schema.org","@graph":[publisher,person,posting(path,meta),breadcrumb(path,meta.headline,true)]};
  }
  if(key==="blog")return {"@context":"https://schema.org","@graph":[publisher,{"@type":"Blog","@id":origin+path+"#blog",url:origin+path,name:"JR’s Device Care blog",publisher:{"@id":publisher["@id"]},blogPost:[{"@id":origin+articlePath+"#article"},{"@id":origin+"/blog/iphone-duo-review/#article"}]},breadcrumb(path,"Blog")]};
}
