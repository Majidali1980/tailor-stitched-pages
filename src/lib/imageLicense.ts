// Shared image-licence metadata for every ImageObject emitted in JSON-LD.
// Google's image-licence rich result requires these four fields on each
// ImageObject: license, acquireLicensePage, copyrightNotice and creator.
// The licence URL must point at a real page on this site that states the
// licence terms — see src/pages/License.tsx (/license).
export const IMAGE_LICENSE_URL = 'https://matailor.lovable.app/license';
export const IMAGE_COPYRIGHT_NOTICE = '© 2026 MA Tailor. All rights reserved.';
export const IMAGE_CREATOR = {
  '@type': 'Organization',
  name: 'MA Tailor',
  url: 'https://matailor.lovable.app/',
} as const;

export function imageLicenseFields() {
  return {
    license: IMAGE_LICENSE_URL,
    acquireLicensePage: IMAGE_LICENSE_URL,
    copyrightNotice: IMAGE_COPYRIGHT_NOTICE,
    creator: { ...IMAGE_CREATOR },
  };
}
