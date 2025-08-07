const fs = require('fs');
const { execSync } = require('child_process');

// Verificar si ImageMagick está instalado
try {
    execSync('convert -version', { stdio: 'ignore' });
} catch (error) {
    console.log('❌ ImageMagick no está instalado. Por favor instálalo:');
    console.log('   macOS: brew install imagemagick');
    console.log('   Ubuntu: sudo apt-get install imagemagick');
    console.log('   Windows: Descarga desde https://imagemagick.org/');
    process.exit(1);
}

// Tamaños de iconos requeridos
const sizes = [16, 48, 128];

console.log('🎨 Generando iconos...');

sizes.forEach(size => {
    const outputFile = `icon${size}.png`;
    const command = `convert -background transparent -size ${size}x${size} icon.svg ${outputFile}`;

    try {
        execSync(command);
        console.log(`✅ Generado: ${outputFile}`);
    } catch (error) {
        console.log(`❌ Error generando ${outputFile}:`, error.message);
    }
});

console.log('\n🎉 ¡Iconos generados exitosamente!');
console.log('📁 Archivos creados:');
sizes.forEach(size => {
    console.log(`   - icon${size}.png`);
}); 