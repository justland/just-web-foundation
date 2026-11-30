import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as n,a as r,c as i,l as a,n as o,o as s,r as c,s as l,xt as u}from"./iframe-Di7_6j3F.js";import{n as d,t as f}from"./src-DNdTFUYQ.js";var p;function m(){return(m=t((()=>{p=`import type { ClassNameProps } from '@just-web/toolkits'
import { StoryCard } from '@repobuddy/storybook'
import type { PropsWithChildren } from 'react'

export default () => (
	<StoryCard appearance="output">
		<MyComponent className="font-extrabold">Hello in extra bold</MyComponent>
	</StoryCard>
)

function MyComponent({ className, children }: PropsWithChildren<ClassNameProps>) {
	return <div className={className}>{children}</div>
}
`})))()}var h;function g(){return(g=t((()=>{h=`/**
 * Interface for component props that include a className property.
 * The className property accepts a string value for CSS class names.
 */
export interface ClassNameProps {
	className?: string | undefined
}
`})))()}var _,v,y,b,x,S;function C(){return(C=t((()=>{f(),l(),_=e(n(),1),o(),m(),g(),v=u(),y={title:`class-name/ClassNameProps`,tags:[`type`,`version:1.0`,`!test`],render:()=>(0,v.jsx)(v.Fragment,{})},b={tags:[`source`],parameters:r({source:{code:h}}),decorators:[a({content:(0,v.jsxs)(`p`,{children:[(0,v.jsx)(`code`,{children:`ClassNameProps`}),` describes the standard type of the `,(0,v.jsx)(`code`,{children:`className`}),` `,`property.`]})}),i()]},x={tags:[`use-case`,`editor`],parameters:r({source:{code:p}}),decorators:[a({content:(0,v.jsx)(`p`,{children:`Use it by itself or combine with other props.`})}),i()]},c(x,{availableImports:{"@just-web/toolkits":d,"@repobuddy/storybook":s,react:_},code:x.parameters?.docs?.source?.code}),S=[`Specification`,`BasicUsage`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['source'],
  parameters: defineDocsParam({
    source: {
      code: source
    }
  }),
  decorators: [withStoryCard({
    content: <p>
                    <code>ClassNameProps</code> describes the standard type of the <code>className</code>{' '}
                    property.
                </p>
  }), showSource()]
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['use-case', 'editor'],
  parameters: defineDocsParam({
    source: {
      code
    }
  }),
  decorators: [withStoryCard({
    content: <p>Use it by itself or combine with other props.</p>
  }), showSource()]
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as BasicUsage,b as Specification,S as __namedExportsOrder,y as default};