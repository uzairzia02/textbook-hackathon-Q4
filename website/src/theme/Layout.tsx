import React from 'react';
import Layout from '@theme-original/Layout';
import TranslationToggle from '@site/src/components/TranslationToggle';

export default function LayoutWrapper(props) {
  return (
    <>
      <Layout {...props}>
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
          <TranslationToggle />
        </div>
        {props.children}
      </Layout>
    </>
  );
}
