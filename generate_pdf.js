const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // 获取当前目录下的 index.html 的绝对路径
    const filePath = path.join(__dirname, 'index.html');
    const fileUrl = `file://${filePath}`;

    // 加载页面
    await page.goto(fileUrl, { waitUntil: 'networkidle0' });

    // 强制设置媒体类型为 print, 这样会应用 @media print 样式
    await page.emulateMediaType('print');

    // 导出 PDF
    const pdfPath = path.join(__dirname, '赵俊翱_简历.pdf');
    await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true, // 打印背景色和图像
        margin: {
            top: '0',
            right: '0',
            bottom: '0',
            left: '0'
        }
    });

    console.log('PDF generated successfully at:', pdfPath);
    await browser.close();
})();
