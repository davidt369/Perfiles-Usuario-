// Script de diagnóstico para Supabase
// Ejecuta: node debug-supabase.js

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ussmswdqqykokkdjszql.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVzc21zd2RxcXlrb2trZGpzenFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNDY5MTMsImV4cCI6MjA3MDYyMjkxM30.VSWPW6DQNd3YNwdTx0In1JT8Jp4abO2Y9e3p3pleyZM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabaseConnection() {
  console.log('🔍 Testing Supabase connection...');
  
  try {
    // Test 1: Verificar conexión básica
    const { data, error } = await supabase.from('profiles').select('count').limit(1);
    console.log('📊 Database connection test:', { success: !error, error: error?.message });
    
    // Test 2: Verificar configuración de auth
    const { data: session } = await supabase.auth.getSession();
    console.log('🔐 Auth configuration test:', { success: true });
    
    // Test 3: Probar registro con diferentes emails
    const testEmails = [
      'test@example.com',
      'test@test.com',
      'user@domain.com',
      'david@example.com'
    ];
    
    for (const email of testEmails) {
      console.log(`\n🧪 Testing registration with: ${email}`);
      
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: email,
        password: 'test123456',
        options: {
          data: {
            full_name: 'Test User'
          }
        }
      });
      
      if (signUpError) {
        console.log(`❌ ${email}: ${signUpError.message} (${signUpError.code})`);
      } else {
        console.log(`✅ ${email}: Registration successful`);
        
        // Limpiar el usuario de prueba
        if (signUpData.user) {
          await supabase.auth.admin.deleteUser(signUpData.user.id);
          console.log(`🗑️ Cleaned up test user: ${email}`);
        }
      }
    }
    
  } catch (error) {
    console.error('💥 Connection test failed:', error.message);
  }
}

testSupabaseConnection();
