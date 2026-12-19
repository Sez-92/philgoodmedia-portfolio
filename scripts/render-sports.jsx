import React from 'react';
import {renderToString} from 'react-dom/server';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import App from '../src/App.jsx';
import {siteUrl,pageMeta} from '../src/seo.js';

const template = readFileSync('dist/index.html','utf8');
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for (const route of ['home','vereinssport','local']) {
  const meta = pageMeta(route);
  const url = siteUrl + meta.path;
  const image = siteUrl + meta.image;
  const markup = renderToString(<App initialRoute={route}/>);
  let html = template
    .replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>')
    .replace(/<title>.*?<\/title>/,()=>'<title>'+escape(meta.title)+'</title>')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/,()=>'<link rel="canonical" href="'+url+'" />');
  const tags = {description:meta.description,'og:title':meta.title,'og:description':meta.description,'og:url':url,'og:image':image,'twitter:title':meta.title,'twitter:description':meta.description,'twitter:url':url,'twitter:image':image};
  html = html.replace(/<meta (name|property)="([^"]+)" content="[^"]*"\s*\/>/g,(tag,attr,key)=>Object.hasOwn(tags,key)?'<meta '+attr+'="'+key+'" content="'+escape(tags[key])+'" />':tag);
  if (route === 'vereinssport') {
    html = html.replace('<meta name="theme-color" content="#ffffff" />','<meta name="theme-color" content="#0e0e0e" />')
      .replace('</head>','<link rel="preload" as="font" href="/fonts/Anton-Regular.woff2" type="font/woff2" crossorigin /></head>');
  }
  if (route === 'local') {
    html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(_,open,json,close)=>{
      const data = JSON.parse(json);
      data['@graph'].push({
        '@type':'Service','@id':url+'#service',url,name:'Mediendesign und Grafikdesign in Recklinghausen',
        description:meta.description,provider:{'@id':siteUrl+'/#business'},
        areaServed:{'@type':'City',name:'Recklinghausen'},
        serviceType:['Grafikdesign','Brand Design','Corporate Design','Printdesign','Packaging Design','Social-Media-Design','Messedesign']
      });
      return open+JSON.stringify(data,null,2)+close;
    });
  }
  const directory = 'dist'+meta.path;
  mkdirSync(directory,{recursive:true});
  writeFileSync(directory+'index.html',html);
  console.log('Prerendered '+meta.path);
}
