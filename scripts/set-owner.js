const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
const envFile = fs.readFileSync(envPath, 'utf8');

let supabaseUrl = '';
let serviceRoleKey = '';

envFile.split('\n').forEach(line => {
  if (line.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) supabaseUrl = line.split('=')[1];
  if (line.startsWith('SUPABASE_SERVICE_ROLE_KEY=')) serviceRoleKey = line.split('=')[1];
});

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function setOwner() {
  const { data, error } = await supabase.from('profiles').update({ role: 'owner' }).eq('email', 'admin@einfach.com');
  console.log("Update profile:", data, error);
}

setOwner();
