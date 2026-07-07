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

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing supabase URL or service role key in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function createTestUser() {
  console.log("Creating test user admin@einfach.com...");
  const { data, error } = await supabase.auth.admin.createUser({
    email: 'admin@einfach.com',
    password: 'password123',
    email_confirm: true,
    user_metadata: { full_name: 'Test Admin' }
  });

  if (error) {
    if (error.message.includes('already registered')) {
        console.log("User already exists! Resetting password...");
        await supabase.auth.admin.updateUserById(
            "replace-with-id-later", 
            { password: 'password123' }
        );
        console.log("Use admin@einfach.com / password123 to login.");
        return;
    }
    console.error("Error creating user:", error);
    return;
  }

  console.log("Created user with ID:", data.user.id);
  
  // Set them to owner in profiles
  console.log("Setting role to 'owner'...");
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ role: 'owner' })
    .eq('id', data.user.id);

  if (profileError) {
    console.error("Error updating profile role:", profileError);
  } else {
    console.log("Success! You can now log in with:");
    console.log("Email: admin@einfach.com");
    console.log("Password: password123");
  }
}

createTestUser();
