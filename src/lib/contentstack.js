// Importing Contentstack SDK
import Contentstack from 'contentstack';
import ContentstackLivePreview from '@contentstack/live-preview-utils';

// Check if Live Preview is enabled
const isLivePreviewEnabled = import.meta.env.VITE_PUBLIC_CONTENTSTACK_PREVIEW === 'true';

// Initialize Contentstack Stack with Live Preview configuration
export const stack = Contentstack.Stack({ 
  api_key: import.meta.env.VITE_CONTENTSTACK_API_KEY,
  delivery_token: import.meta.env.VITE_CONTENTSTACK_DELIVERY_TOKEN,
  environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
  region: import.meta.env.VITE_CONTENTSTACK_REGION || 'us',
  ...(isLivePreviewEnabled && {
    live_preview: {
      enable: true,
      preview_token: import.meta.env.VITE_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN,
      host: import.meta.env.VITE_CONTENTSTACK_PREVIEW_HOST || 'rest-preview.contentstack.com',
    }
  }),
});

// Initialize Live Preview only if enabled
if (isLivePreviewEnabled) {
  ContentstackLivePreview.init({
    enable: true,
    ssr: false,
    stackSdk: stack,
    // Recommended: Enables Edit Tags
    editButton: { enable: true },
    stackDetails: {
      apiKey: import.meta.env.VITE_CONTENTSTACK_API_KEY,
      environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
      branch: import.meta.env.VITE_CONTENTSTACK_BRANCH || 'main',
    },
    clientUrlParams: {
      protocol: 'https',
      host: import.meta.env.VITE_CONTENTSTACK_APP_HOST || 'app.contentstack.com', // Use region-specific host if applicable
      port: 443,
    },
  });
}


// Function to fetch page data based on the URL
export async function getPage(url) {
  try {
    const Query = stack.ContentType('page').Query();
    const result = await Query.where('url', url).toJSON().find();
    
    // Contentstack SDK returns [entries, count] where entries is an array
    if (result && result[0] && result[0].length > 0) {
      return result[0][0];
    }
    return null;
  } catch (error) {
    console.error('Error fetching page:', error);
    throw error;
  }
}

// Function to fetch page entry by UID
export async function getPageByUid(uid) {
  try {
    const entry = await stack.ContentType('page').Entry(uid).toJSON().fetch();
    return entry;
  } catch (error) {
    console.error('Error fetching page by UID:', error);
    throw error;
  }
}

// Function to fetch header entries
export async function getHeader() {
  try {
    const Query = stack.ContentType('header').Query();
    const result = await Query.toJSON().find();
    
    // Contentstack SDK returns [entries, count] where entries is an array
    if (result && result[0] && result[0].length > 0) {
      return result[0][0];
    }
    return null;
  } catch (error) {
    console.error('Error fetching header:', error);
    throw error;
  }
}

// Function to fetch footer entries
export async function getFooter() {
  try {
    const Query = stack.ContentType('footer').Query();
    const result = await Query.toJSON().find();
    
    // Contentstack SDK returns [entries, count] where entries is an array
    if (result && result[0] && result[0].length > 0) {
      return result[0][0];
    }
    return null;
  } catch (error) {
    console.error('Error fetching footer:', error);
    throw error;
  }
}

// Function to fetch login entries
export async function getLogin() {
  try {
    const Query = stack.ContentType('log_in').Query();
    const result = await Query.toJSON().find();
    
    // Contentstack SDK returns [entries, count] where entries is an array
    if (result && result[0] && result[0].length > 0) {
      return result[0][0];
    }
    return null;
  } catch (error) {
    console.error('Error fetching login:', error);
    throw error;
  }
}
