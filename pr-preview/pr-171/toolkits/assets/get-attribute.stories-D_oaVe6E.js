import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,i as r,l as i,s as a,xt as o}from"./iframe-DckkVPxd.js";import{t as s}from"./src-Da5i8217.js";import{a as c}from"./observe-data-attribute-DUJudJwT.js";import{n as l,t as u}from"./dedent-PcFMyqnX.js";var d;function f(){return(f=e((()=>{d=`/**
 * Gets the value of an attribute from an element.
 *
 * @param qualifiedName - The name of the attribute to get
 * @param element - The element to get the attribute from (accepts null e.g. from refs). Defaults to \`document.documentElement\`
 * @returns The attribute value cast to type T, or null if the attribute doesn't exist.
 *   Returns null when no element is given and \`document\` is unavailable (e.g. SSR).
 *
 * @example
 * \`\`\`ts
 * // Get theme from document root
 * const theme = getAttribute('data-theme')
 *
 * // Get data-testid from a specific element
 * const testId = getAttribute('data-testid', element)
 * \`\`\`
 */
export function getAttribute<T extends string>(
	qualifiedName: T,
	element?: Element | null | undefined
) {
	const el = element ?? (typeof document !== 'undefined' ? document.documentElement : undefined)
	return el ? el.getAttribute(qualifiedName) : null
}
`})))()}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{s(),a(),l(),f(),p=o(),m={title:`attributes/getAttribute`,tags:[`func`,`version:1.0`],parameters:t({description:{component:`A utility function to get attribute values from DOM element`}}),argTypes:{qualifiedName:{control:`text`},element:{control:!1}},args:{qualifiedName:`data-subject`},render:()=>(0,p.jsx)(p.Fragment,{})},h={parameters:t({description:{story:`By default, gets the value of an attribute from document root`},source:{code:u`
                document.documentElement.setAttribute('data-theme', 'some value')
                console.log(getAttribute('data-theme'))
                `}}),loaders:[({args:{qualifiedName:e}})=>{document.documentElement.setAttribute(e,`some value`)}],decorators:[i(),n()],render(e){let t=c(e.qualifiedName);return(0,p.jsx)(r,{appearance:`output`,children:(0,p.jsx)(`pre`,{children:JSON.stringify(t,null,2)})})}},g={args:{qualifiedName:`data-custom`},parameters:t({description:{story:`Gets an attribute value from a specific element`},source:{code:u`
                const element = document.createElement('div')
                element.setAttribute(qualifiedName, 'test-value')
                const value = getAttribute(qualifiedName, element)
            `}}),decorators:[i(),n()],render(e){let t=document.createElement(`div`);t.setAttribute(e.qualifiedName,`test-value`);let n=c(e.qualifiedName,t);return(0,p.jsx)(r,{appearance:`output`,children:(0,p.jsx)(`pre`,{children:JSON.stringify(n,null,2)})})}},_={tags:[`unit`],args:{qualifiedName:`data-not-exist`},parameters:t({description:{story:`Returns null when trying to get a non-existent attribute`},source:{code:u`
                console.log(getAttribute('data-not-exist'))
            `}}),decorators:[i(),n()],render(e){let t=c(e.qualifiedName);return(0,p.jsx)(r,{appearance:`output`,children:(0,p.jsx)(`pre`,{children:JSON.stringify(t,null,2)})})}},v={tags:[`source`],parameters:t({source:{code:d}}),decorators:[n()]},y=[`FromDocumentRoot`,`FromSpecificElement`,`NonExistentAttribute`,`Source`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: defineDocsParam({
    description: {
      story: 'By default, gets the value of an attribute from document root'
    },
    source: {
      code: dedent\`
                document.documentElement.setAttribute('data-theme', 'some value')
                console.log(getAttribute('data-theme'))
                \`
    }
  }),
  loaders: [({
    args: {
      qualifiedName
    }
  }) => {
    document.documentElement.setAttribute(qualifiedName, 'some value');
  }],
  decorators: [withStoryCard(), showSource()],
  render(props) {
    const value = getAttribute(props.qualifiedName);
    return <StoryCard appearance="output">
                <pre>{JSON.stringify(value, null, 2)}</pre>
            </StoryCard>;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    qualifiedName: 'data-custom'
  },
  parameters: defineDocsParam({
    description: {
      story: 'Gets an attribute value from a specific element'
    },
    source: {
      code: dedent\`
                const element = document.createElement('div')
                element.setAttribute(qualifiedName, 'test-value')
                const value = getAttribute(qualifiedName, element)
            \`
    }
  }),
  decorators: [withStoryCard(), showSource()],
  render(props) {
    const element = document.createElement('div');
    element.setAttribute(props.qualifiedName, 'test-value');
    const value = getAttribute(props.qualifiedName, element);
    return <StoryCard appearance="output">
                <pre>{JSON.stringify(value, null, 2)}</pre>
            </StoryCard>;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['unit'],
  args: {
    qualifiedName: 'data-not-exist'
  },
  parameters: defineDocsParam({
    description: {
      story: 'Returns null when trying to get a non-existent attribute'
    },
    source: {
      code: dedent\`
                console.log(getAttribute('data-not-exist'))
            \`
    }
  }),
  decorators: [withStoryCard(), showSource()],
  render(props) {
    const value = getAttribute(props.qualifiedName);
    return <StoryCard appearance="output">
                <pre>{JSON.stringify(value, null, 2)}</pre>
            </StoryCard>;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['source'],
  parameters: defineDocsParam({
    source: {
      code
    }
  }),
  decorators: [showSource()]
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as FromDocumentRoot,g as FromSpecificElement,_ as NonExistentAttribute,v as Source,y as __namedExportsOrder,m as default};