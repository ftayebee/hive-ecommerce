import type { WorkCategory } from '../types/content'
import { work as allWork } from './work'

export const workCategoryLabel: Record<WorkCategory, string> = {
  'listing-images': 'Amazon Listing Images',
  'a-plus-content': 'A+ Content',
  'brand-stories': 'Brand Stories',
  'storefronts': 'Storefronts',
  'packaging': 'Packaging',
  'product-photography': 'Product Photography',
  'ecommerce-websites': 'eCommerce Websites',
}

export const workItems = allWork.filter(w => w.approval === 'approved')
export const getWork = (slug: string) => workItems.find(w => w.slug === slug)
