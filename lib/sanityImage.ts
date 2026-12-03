import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from './sanity';
import type { SanityImage } from '@/types/sanity';

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

/**
 * Resolve either a Sanity image object or a local/public image path to a usable URL.
 */
export function resolveImageUrl(
  image: SanityImage | string | null | undefined,
  width = 800,
  height = 600
): string {
  if (!image) return '/images/chemicals.jpg';

  if (typeof image === 'string') {
    return image;
  }

  if (builder && image.asset?._ref) {
    return builder.image(image).width(width).height(height).url();
  }

  return '/images/chemicals.jpg';
}

/** @deprecated Prefer resolveImageUrl — kept for existing call sites */
export function urlFor(source: SanityImage) {
  if (!builder) {
    return {
      width: () => ({
        height: () => ({
          url: () => '/images/chemicals.jpg',
        }),
      }),
    };
  }

  return builder.image(source);
}
