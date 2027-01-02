import { build } from 'esbuild';
import { readFileSync,writeFileSync } from 'node:fs';
const credits=['three','topojson-client','world-atlas'].map(name=>name+'\n'+readFileSync('node_modules/'+name+'/LICENSE','utf8')).join('\n');
for(const test of [false,true]){
 const result=await build({entryPoints:['scene.js'],bundle:true,write:false,minify:true,define:{EXPORT_MODEL:JSON.stringify(test)}});
 const template=readFileSync("layout.html","utf8");
 const js=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
 const html=template.replace('<!--bundle-->',()=>'<!--\n'+credits+'\n-->\n<script>'+js+'</script>');
 writeFileSync(test?'test.html':'lounge.html',html);
 if(!test)writeFileSync('lounge-editor.html',html.replace('<body>','<body data-edit="yes">'));
}
