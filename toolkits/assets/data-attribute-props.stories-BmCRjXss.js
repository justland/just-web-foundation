import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,s as r,xt as i}from"./iframe-Di7_6j3F.js";import{n as a,t as o}from"./dedent-PcFMyqnX.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{r(),a(),s=i(),c={title:`attributes/DataAttributeProps`,tags:[`type`,`version:3.3`],render:()=>(0,s.jsx)(s.Fragment,{})},l={parameters:t({description:{story:`Basic usage of DataAttributeProps with predefined attributes.`},source:{code:o`
                import type { DataAttributeProps } from '@just-web/toolkits'

                const props: DataAttributeProps = {
                    'data-metrics': 'button-click',
                    'data-testid': 'submit-button'
                }
            `}}),decorators:[n()]},u={parameters:t({description:{story:`Using custom data-* attributes with any value type.`},source:{code:o`
                import type { DataAttributeProps } from '@just-web/toolkits'

                const props: DataAttributeProps = {
                    'data-metrics': 'form-submit',
                    'data-testid': 'contact-form',
                    'data-custom': 'value',
                    'data-count': 42,
                    'data-enabled': true
                }
            `}}),decorators:[n()]},d={parameters:t({description:{story:`All attributes are optional, allowing for flexible usage.`},source:{code:o`
                import type { DataAttributeProps } from '@just-web/toolkits'

                // All attributes are optional
                const props: DataAttributeProps = {}
            `}}),decorators:[n()]},f=[`BasicUsage`,`CustomDataAttributes`,`OptionalAttributes`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: defineDocsParam({
    description: {
      story: 'Basic usage of DataAttributeProps with predefined attributes.'
    },
    source: {
      code: dedent\`
                import type { DataAttributeProps } from '@just-web/toolkits'

                const props: DataAttributeProps = {
                    'data-metrics': 'button-click',
                    'data-testid': 'submit-button'
                }
            \`
    }
  }),
  decorators: [showSource()]
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: defineDocsParam({
    description: {
      story: 'Using custom data-* attributes with any value type.'
    },
    source: {
      code: dedent\`
                import type { DataAttributeProps } from '@just-web/toolkits'

                const props: DataAttributeProps = {
                    'data-metrics': 'form-submit',
                    'data-testid': 'contact-form',
                    'data-custom': 'value',
                    'data-count': 42,
                    'data-enabled': true
                }
            \`
    }
  }),
  decorators: [showSource()]
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: defineDocsParam({
    description: {
      story: 'All attributes are optional, allowing for flexible usage.'
    },
    source: {
      code: dedent\`
                import type { DataAttributeProps } from '@just-web/toolkits'

                // All attributes are optional
                const props: DataAttributeProps = {}
            \`
    }
  }),
  decorators: [showSource()]
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as BasicUsage,u as CustomDataAttributes,d as OptionalAttributes,f as __namedExportsOrder,c as default};