const { execSync } = require('child_process')

console.log('Тестирование новогодней ёлки \n')

const heights = [0, 1, 2, 3, 4, 5, 10]

heights.forEach(height => {
    console.log(`\n${'-'.repeat(50)}`)
    console.log(`ТЕСТ: Высота = ${height}`)
    console.log('-'.repeat(50))
    
    try { 
    const isWindows = process.platform === 'win32'
    const command = isWindows 
        ? `set HEIGHT=${height} && node task.js`
        : `HEIGHT=${height} node task.js`
    
    const output = execSync(command, { encoding: 'utf8', shell: true })
    console.log(output)
    console.log('✅ Программа выполнена успешно')
} catch (error) {
    console.log('❌ ОШИБКА:', error.message)
}
})

console.log('\n' + '-'.repeat(50))
console.log('🎄 Все тесты завершены! 🎄')
console.log('-'.repeat(50))