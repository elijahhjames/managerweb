import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabaseUrl = 'https://srphikbfpejrmsrcxopl.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNycGhpa2JmcGVqcm1zcmN4b3BsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkzNDMwNzQsImV4cCI6MjA2NDkxOTA3NH0.3twouvLDJgAtf9qZM7q4VhQnSaEB1eWxj5C1rk2mWcE';

const supabase = createClient(supabaseUrl, supabaseKey);

async function uploadImage() {
  try {
    const imageBuffer = readFileSync('./public/image.png');

    const { data, error } = await supabase.storage
      .from('email-assets')
      .upload('app-store-badge.png', imageBuffer, {
        contentType: 'image/png',
        upsert: true
      });

    if (error) {
      console.error('Error uploading:', error);
      process.exit(1);
    }

    const { data: urlData } = supabase.storage
      .from('email-assets')
      .getPublicUrl('app-store-badge.png');

    console.log('Success! Public URL:', urlData.publicUrl);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

uploadImage();
