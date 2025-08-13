// Utilidad para limpiar usuarios de prueba en Supabase
// Úsalo solo en desarrollo para limpiar la base de datos

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ussmswdqqykokkdjszql.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVzc21zd2RxcXlrb2trZGpzenFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNDY5MTMsImV4cCI6MjA3MDYyMjkxM30.VSWPW6DQNd3YNwdTx0In1JT8Jp4abO2Y9e3p3pleyZM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function cleanupTestUsers() {
  console.log('🧹 Cleaning up test users...');
  console.log('⚠️  ADVERTENCIA: Esta función solo debe usarse en desarrollo');
  
  try {
    // Nota: Para eliminar usuarios necesitas permisos de administrador
    // Esto requiere usar la API de administración de Supabase
    console.log('ℹ️  Para limpiar usuarios de prueba:');
    console.log('1. Ve a Supabase Dashboard > Authentication > Users');
    console.log('2. Elimina manualmente los usuarios de prueba');
    console.log('3. O usa la API de administración con service key');
    
    // Alternativamente, puedes limpiar solo los perfiles
    const { data: profiles, error } = await supabase
      .from('profiles')
      .select('*');
    
    if (error) {
      console.error('❌ Error fetching profiles:', error.message);
      return;
    }
    
    console.log(`📊 Found ${profiles?.length || 0} profiles in database`);
    
    if (profiles && profiles.length > 0) {
      console.log('👥 Existing profiles:');
      profiles.forEach(profile => {
        console.log(`  - ${profile.email} (${profile.full_name})`);
      });
    }
    
  } catch (error) {
    console.error('💥 Cleanup failed:', error.message);
  }
}

cleanupTestUsers();
