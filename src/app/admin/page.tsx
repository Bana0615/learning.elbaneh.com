import Script from 'next/script';
import fs from 'fs';
import path from 'path';
import { load } from 'js-yaml';

export default function AdminPage() {
  const configPath = path.join(process.cwd(), 'src/app/admin/config.yml');
  const fileContents = fs.readFileSync(configPath, 'utf8');

  const configJson = JSON.stringify(load(fileContents));

  return (
    <>
      <div id="nc-root" />

      {/* 1. Next.js Script (Capital S) to set the manual init flag BEFORE Decap loads */}
      <Script
        id="cms-manual-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: `window.CMS_MANUAL_INIT = true;` }}
      />

      {/* 2. Load Identity and Decap CMS asynchronously */}
      <Script
        src="https://identity.netlify.com/v1/netlify-identity-widget.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"
        strategy="afterInteractive"
      />

      {/* 3. Poll for window.CMS to be ready, then initialize securely */}
      <Script
        id="decap-cms-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            let cmsInterval = setInterval(function() {
              if (window.CMS) {
                clearInterval(cmsInterval);
                const config = ${configJson};

                if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                  config.local_backend = true;
                } else {
                  delete config.local_backend;
                }

                window.CMS.init({ config });
              }
            }, 50);
          `,
        }}
      />
    </>
  );
}
